import React from 'react'
import { Calendar, AlertTriangle } from 'lucide-react'
import { KioskLayout } from '@/components/widgets/user-layout'

const management = [
  {
    num: 1,
    fio: 'ГОРУДКО\nПавел Сергеевич',
    position: 'Генеральный директор',
    room: '204А',
    phone: '373-35-23',
    schedule: '4-ый четверг месяца\nс 08.00 до 12.00',
  },
  {
    num: 2,
    fio: 'КАТРАЧ\nВиталий Викторович',
    position: 'Первый заместитель генерального директора — главный инженер',
    room: '204А',
    phone: '358-89-10',
    schedule: '3-ий четверг месяца\nс 08.00 до 12.00',
  },
  {
    num: 3,
    fio: 'ЛАУЩЕНКО\nАндрей Владимирович',
    position: 'Заместитель генерального директора по капитальному строительству',
    room: '204А',
    phone: '218-42-20',
    schedule: '1-ый вторник месяца\nс 08.00 до 11.00',
  },
  {
    num: 4,
    fio: 'КУРИЛЬЧИК\nАлла Ивановна',
    position: 'Заместитель генерального директора по идеологии, социальным вопросам и управлению имуществом',
    room: '204А',
    phone: '218-42-20',
    schedule: '1-ый понедельник месяца\nс 08.00 до 11.00',
  },
  {
    num: 5,
    fio: 'ФОМЕНКОВ\nДмитрий Николаевич',
    position: 'Заместитель генерального директора по общим вопросам',
    room: '204А',
    phone: '218-42-20',
    schedule: '2-ой понедельник месяца\nс 08.00 до 11.00',
  },
  {
    num: 6,
    fio: 'БУЛЫГА\nВадим Николаевич',
    position: 'Заместитель генерального директора по сбыту энергии',
    room: '204А',
    phone: '218-42-20',
    schedule: '3-ий понедельник месяца\nс 08.00 до 12.00',
  },
  {
    num: 7,
    fio: 'ДУБОВИК\nВячеслав Николаевич',
    position: 'Заместитель генерального директора по экономическим и финансовым вопросам',
    room: '204А',
    phone: '218-42-20',
    schedule: '3-ий вторник месяца\nс 08.00 до 12.00',
  },
  {
    num: 8,
    fio: 'БУМАГИН\nАлександр Анатольевич',
    position: 'Заместитель генерального директора по безопасности, режиму и подбору кадров',
    room: '204А',
    phone: '218-42-20',
    schedule: '3-я среда месяца\nс 14.00 до 17.00',
  },
  {
    num: 9,
    fio: 'ТИШКЕВИЧ\nАндрей Леонидович',
    position: 'Заместитель генерального директора',
    room: '204А',
    phone: '218-42-20',
    schedule: '4-ый понедельник месяца\nс 08.00 до 11.00',
  },
]

const PersonalReceptionPage: React.FC = () => {
  return (
    <KioskLayout title="Личный приём граждан" backTo="/appeals">
      <div className="scrollbar-kiosk flex h-full flex-col gap-5 overflow-y-auto">
        <div className="rounded-card bg-[#F5F7FA] p-8">
          <div className="mb-5 text-[26px] font-semibold text-primary">
            График личного приёма граждан, их представителей, представителей юридических лиц руководством аппарата
            управления РУП «Минскэнерго»
          </div>

          <div className="mb-6 flex items-start gap-4 rounded-card bg-error/10 p-5">
            <AlertTriangle size={32} className="mt-0.5 shrink-0 text-error" />
            <div className="text-[24px] font-semibold text-error">
              Приём осуществляется ТОЛЬКО по предварительной записи!
            </div>
          </div>

          <div className="mb-5 flex flex-col gap-3 text-[24px] text-text-body">
            <p>
              Личный прием проводится руководителями 1 раз в месяц по адресу ул. Аранская, 24.
            </p>
            <div className="flex items-center gap-3 text-[22px]">
              <Calendar size={26} className="text-primary" />
              <span>
                Запись на прием осуществляется{' '}
                <span className="font-semibold">понедельник-четверг: с 8:00 до 12:00 и с 12:48 до 17:00</span>
              </span>
            </div>
            <div className="flex items-center gap-3 text-[22px] pl-[38px]">
              <span>
                <span className="font-semibold">пятница:</span> с 8:00 до 12:00 и с 12:48 до 16:00
              </span>
            </div>
            <div className="flex items-center gap-3 text-[22px] pl-[38px]">
              <span>
                <span className="font-semibold">предпраздничные дни:</span> с 8:00 до 12:00 и с 12:48 до 16:00
              </span>
            </div>
            <p>
              Окончание предварительной записи осуществляется за два рабочих дня до проведения личного приема.
            </p>
          </div>

          <div className="mb-4 text-[22px] font-semibold text-primary">
            Записаться на личный прием к руководству РУП «Минскэнерго»
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[20px]">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-divider px-3 py-3 text-center font-semibold">п/н</th>
                  <th className="border border-divider px-3 py-3 text-left font-semibold">Ф.И.О. Руководителя</th>
                  <th className="border border-divider px-3 py-3 text-left font-semibold">Занимаемая должность</th>
                  <th className="border border-divider px-3 py-3 text-center font-semibold">№ кабинета</th>
                  <th className="border border-divider px-3 py-3 text-center font-semibold">№ телефона</th>
                  <th className="border border-divider px-3 py-3 text-left font-semibold">Дни недели/время приема</th>
                </tr>
              </thead>
              <tbody>
                {management.map((m) => (
                  <tr key={m.num} className="even:bg-white/60">
                    <td className="border border-divider px-3 py-3 text-center align-top">{m.num}</td>
                    <td className="border border-divider px-3 py-3 align-top whitespace-pre-line">{m.fio}</td>
                    <td className="border border-divider px-3 py-3 align-top">{m.position}</td>
                    <td className="border border-divider px-3 py-3 text-center align-top">{m.room}</td>
                    <td className="border border-divider px-3 py-3 text-center align-top whitespace-nowrap">{m.phone}</td>
                    <td className="border border-divider px-3 py-3 align-top whitespace-pre-line">{m.schedule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </KioskLayout>
  )
}

export { PersonalReceptionPage }
