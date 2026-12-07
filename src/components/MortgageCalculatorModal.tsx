import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { X, CheckCircle2, Home } from 'lucide-react';
import { useCms } from '../context/CmsContext';

interface MortgageCalculatorModalProps {
  open: boolean;
  onClose: () => void;
  initialPrice?: number;
}

const PROGRAMS = [
  { id: 'base', label: 'Базовая программа', rate: 13.7, oldRate: 15.3, minDownPct: 10 },
  { id: 'military', label: 'Военная', rate: 13.1, oldRate: 14.5, minDownPct: 15 },
  { id: 'cert', label: 'Госсертификаты', rate: 1.7, oldRate: 3.0, minDownPct: 10 },
  { id: 'zero', label: 'Без первого взноса', rate: 14.5, oldRate: 16.0, minDownPct: 0 },
];

export const MortgageCalculatorModal: React.FC<MortgageCalculatorModalProps> = ({
  open,
  onClose,
  initialPrice = 3000000,
}) => {
  const { properties } = useCms();
  const navigate = useNavigate();

  const [region, setRegion] = useState('Саратов');
  const [purpose, setPurpose] = useState('Квартира на вторичном рынке');
  const [programId, setProgramId] = useState('base');
  const [salaryClient, setSalaryClient] = useState(true);
  const [price, setPrice] = useState(initialPrice);
  const [downPayment, setDownPayment] = useState(Math.round(initialPrice * 0.2));
  const [useMatCap, setUseMatCap] = useState(false);
  const [years] = useState(20);
  const [showSchedule, setShowSchedule] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [sent, setSent] = useState(false);

  const selectedProgram = PROGRAMS.find((p) => p.id === programId) || PROGRAMS[0];

  const handleProgramSelect = (id: string) => {
    setProgramId(id);
    const prog = PROGRAMS.find((p) => p.id === id);
    if (prog) {
      if (prog.minDownPct === 0) {
        setDownPayment(0);
      } else if (downPayment < Math.round((price * prog.minDownPct) / 100)) {
        setDownPayment(Math.round((price * 20) / 100));
      }
    }
  };

  const calc = useMemo(() => {
    const matCapAmount = useMatCap ? 630380 : 0;
    const totalDown = Math.min(price - 100000, downPayment + matCapAmount);
    const loanAmount = Math.max(100000, price - Math.max(0, totalDown));
    const effectiveRate = Math.max(
      1.0,
      Number((selectedProgram.rate - (salaryClient ? 1.0 : 0)).toFixed(1))
    );
    const monthlyRate = effectiveRate / 100 / 12;
    const months = years * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyPayment = Math.round((loanAmount * monthlyRate * factor) / (factor - 1));
    const taxDeduction = Math.min(650000, Math.round(price * 0.13));
    const requiredIncome = Math.round(monthlyPayment * 1.64);
    const downPct = price > 0 ? ((downPayment / price) * 100).toFixed(1).replace('.', ',') : '0,0';

    return {
      loanAmount,
      effectiveRate,
      monthlyPayment,
      taxDeduction,
      requiredIncome,
      downPct,
    };
  }, [price, downPayment, useMatCap, selectedProgram, salaryClient, years]);

  const matchingCount = useMemo(
    () => properties.filter((p) => p.deal === 'buy' && p.price <= price).length,
    [properties, price]
  );

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ипотечный калькулятор"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(28, 16, 32, 0.72)',
      }}
      className="flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        style={{ backgroundColor: '#ffffff', opacity: 1 }}
        className="relative w-full max-w-4xl rounded-3xl shadow-2xl border border-gray-200 p-5 sm:p-8 my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            Ипотечный калькулятор
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-[#21A038] font-extrabold text-sm sm:text-base">
              <span className="w-6 h-6 rounded-full border-2 border-[#21A038] flex items-center justify-center text-xs">
                ✓
              </span>
              <span>СБЕР БАНК</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть калькулятор"
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 pt-6">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <label className="block text-[11px] text-gray-500 mb-1">
                Регион покупки недвижимости
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-gray-900 bg-white"
              >
                <option value="Саратов">Саратов</option>
                <option value="Маркс">Маркс, Саратовская область</option>
                <option value="Энгельс">Энгельс</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-gray-500 mb-1">Цель кредита</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-gray-900 bg-white"
              >
                <option value="Квартира на вторичном рынке">Квартира на вторичном рынке</option>
                <option value="Квартира в новостройке">Квартира в новостройке</option>
                <option value="Жилой дом с участком">Жилой дом с участком</option>
                <option value="Земельный участок">Земельный участок</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {PROGRAMS.map((prog) => {
                const active = prog.id === programId;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => handleProgramSelect(prog.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-[#36A845] border-[#36A845] text-white'
                        : 'bg-white border-gray-200 text-gray-800 hover:border-[#36A845]'
                    }`}
                  >
                    {prog.label}{' '}
                    <span className={active ? 'text-white/95' : 'text-[#21A038]'}>
                      от {prog.rate.toString().replace('.', ',')}%
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-xs sm:text-sm font-medium text-gray-800">
                Получаю зарплату на счёт или карту СберБанка
              </span>
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-xs font-extrabold text-[#21A038]">- 1%</span>
                <button
                  type="button"
                  onClick={() => setSalaryClient((v) => !v)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                    salaryClient ? 'bg-[#36A845]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      salaryClient ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="pt-1">
              <div className="px-3.5 py-2 rounded-xl border border-gray-300 bg-white">
                <div className="text-[11px] text-gray-500">Стоимость недвижимости</div>
                <div className="text-base font-extrabold text-gray-900">
                  {price.toLocaleString('ru-RU')} ₽
                </div>
              </div>
              <input
                type="range"
                min={350000}
                max={15000000}
                step={50000}
                value={price}
                onChange={(e) => {
                  const nextPrice = Number(e.target.value);
                  setPrice(nextPrice);
                  if (downPayment > nextPrice * 0.9) {
                    setDownPayment(Math.round(nextPrice * 0.2));
                  }
                }}
                className="w-full accent-[#36A845] mt-1.5 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400">
                <span>350 тыс. ₽</span>
                <span>15 млн ₽</span>
              </div>
            </div>

            <div>
              <div className="px-3.5 py-2 rounded-xl border border-gray-300 bg-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-gray-500">Первоначальный взнос</div>
                  <div className="text-base font-extrabold text-gray-900">
                    {downPayment.toLocaleString('ru-RU')} ₽
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#21A038]">{calc.downPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.round(price * 0.85)}
                step={25000}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-[#36A845] mt-1.5 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400">
                <span>0 ₽</span>
                <span>{Math.round((price * 0.85) / 1000).toLocaleString('ru-RU')} тыс. ₽</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-xs sm:text-sm font-medium text-gray-800">
                Использовать материнский капитал
              </span>
              <button
                type="button"
                onClick={() => setUseMatCap((v) => !v)}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                  useMatCap ? 'bg-[#36A845]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    useMatCap ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-5 bg-gray-50/80 rounded-2xl p-5 border border-gray-100">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-500">Ежемесячный платеж</div>
                <div className="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">
                  {calc.monthlyPayment.toLocaleString('ru-RU')} ₽
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Процентная ставка</div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-xl sm:text-2xl font-black text-[#21A038]">
                    {calc.effectiveRate.toString().replace('.', ',')}%
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    {selectedProgram.oldRate.toString().replace('.', ',')}%
                  </span>
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Сумма кредита</div>
                <div className="text-base font-extrabold text-gray-900 mt-0.5">
                  {calc.loanAmount.toLocaleString('ru-RU')} ₽
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Налоговый вычет</div>
                <div className="text-base font-extrabold text-gray-900 mt-0.5">
                  {calc.taxDeduction.toLocaleString('ru-RU')} ₽
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-xs text-gray-500">Необходимый доход</div>
                <div className="text-base font-extrabold text-gray-900 mt-0.5">
                  {calc.requiredIncome.toLocaleString('ru-RU')} ₽
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setShowSchedule((v) => !v)}
                className="w-full py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-sm font-bold text-gray-900"
              >
                {showSchedule ? 'Скрыть график платежей' : 'График платежей'}
              </button>

              {showSchedule && (
                <div className="p-3 rounded-xl bg-white border border-gray-200 text-xs space-y-1.5">
                  <div className="font-bold text-gray-800">
                    Ориентировочный расчёт на {years} лет:
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>1-й год (ежемесячно):</span>
                    <span className="font-bold">{calc.monthlyPayment.toLocaleString('ru-RU')} ₽</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>5-й год (ежемесячно):</span>
                    <span className="font-bold">{calc.monthlyPayment.toLocaleString('ru-RU')} ₽</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Досрочное погашение:</span>
                    <span className="text-[#21A038] font-bold">Без комиссии в любой день</span>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setApplyOpen(true);
                  setSent(false);
                }}
                className="w-full py-3.5 rounded-xl bg-[#222222] hover:bg-black text-white text-sm font-bold"
              >
                Подать заявку
              </button>

              {applyOpen && (
                <div className="p-3.5 rounded-xl bg-white border border-gray-200 space-y-2.5">
                  {sent ? (
                    <div className="flex items-center gap-2 text-xs font-bold text-[#21A038]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Заявка отправлена! Специалист «ЮАН» свяжется с вами в ближайшее время.</span>
                    </div>
                  ) : (
                    <>
                      <div className="text-xs font-bold text-gray-800">
                        Одобрение ипотеки через агентство «ЮАН»
                      </div>
                      <input
                        type="text"
                        placeholder="Ваше имя"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs"
                      />
                      <input
                        type="tel"
                        placeholder="+7 (___) ___-__-__"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (clientPhone.trim()) setSent(true);
                        }}
                        className="w-full py-2.5 rounded-lg bg-[#36A845] text-white text-xs font-bold"
                      >
                        Отправить на одобрение
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-[#EEF7F0] border border-[#CBE7D1] flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-gray-900">
                  Мы нашли{' '}
                  <span className="text-[#21A038]">
                    {matchingCount} {matchingCount === 1 ? 'объект' : 'объектов'}
                  </span>
                  , подходящих под ваш бюджет
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(`/catalog?deal=buy&maxPrice=${price}`);
                  }}
                  className="mt-2 px-4 py-1.5 rounded-lg bg-[#36A845] text-white text-xs font-bold"
                >
                  Посмотреть
                </button>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white text-[#21A038] flex items-center justify-center shrink-0 shadow-xs">
                <Home className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
