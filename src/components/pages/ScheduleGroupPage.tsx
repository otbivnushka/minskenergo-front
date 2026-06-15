import { useParams } from 'react-router-dom'
import { KioskLayout } from '../widgets/KioskLayout'

interface Lesson {
  date: string
  time: string
  topic: string
  type: string
  place: string
}

const groups: Record<number, string> = {
  1: 'Группа А-1',
  2: 'Группа Б-2',
  3: 'Группа В-3',
  4: 'Группа Г-4',
}

const lessons: Record<number, Lesson[]> = {
  1: [
    { date: 'Пн, 18.05.2026', time: '12:00–14:00', topic: 'Документы и задачи Госэнергогазнадзора, положение о госэнергогазнадзоре', type: 'Лекция', place: 'филиал УЦ, ауд. 207' },
    { date: 'Пн, 18.05.2026', time: '14:10–16:00', topic: 'Предупреждение коррупции, изменения законодательства', type: 'Лекция', place: 'ауд. 207' },
    { date: 'Вт, 19.05.2026', time: '09:00–11:00', topic: 'Правила эксплуатации и безопасности теплоустановок, подготовка к отопительному сезону', type: 'Лекция', place: 'ауд. 207' },
    { date: 'Вт, 19.05.2026', time: '11:10–13:00', topic: 'Охрана труда и пожарная безопасность', type: 'Лекция', place: 'ауд. 207' },
    { date: 'Вт, 19.05.2026', time: '14:00–16:30', topic: 'Психологическая устойчивость и профилактика конфликтов', type: 'Практическое занятие', place: 'ауд. 207' },
    { date: 'Ср, 20.05.2026', time: '09:00–12:00', topic: 'Административное право, административный процесс, работа с обращениями граждан', type: 'Лекция', place: 'ауд. 207' },
    { date: 'Ср, 20.05.2026', time: '13:00–16:00', topic: 'Предупреждение правонарушений, особенности строительства и приемки объектов', type: 'Лекция', place: 'ауд. 207' },
    { date: 'Чт, 21.05.2026', time: '09:00–13:00', topic: 'Контрольная деятельность, административные процедуры, анализ нарушений', type: 'Лекция', place: 'ауд. 207' },
    { date: 'Чт, 21.05.2026', time: '14:00–16:30', topic: 'Ознакомление с теплоустановками котельной', type: 'Экскурсия', place: 'Котельная' },
    { date: 'Пт, 22.05.2026', time: '09:00–11:30', topic: 'Современные методы диагностики и ремонта тепловых сетей', type: 'Лекция', place: 'ауд. 207' },
  ],
  2: [
    { date: 'Пн, 17.06.2026', time: '09:00–10:30', topic: 'Экономика предприятия', type: 'Лекция', place: 'ауд. 101' },
    { date: 'Ср, 19.06.2026', time: '09:00–10:30', topic: 'Менеджмент', type: 'Практическое занятие', place: 'ауд. 102' },
  ],
  3: [
    { date: 'Пн, 01.07.2026', time: '09:00–10:30', topic: 'Программирование', type: 'Лекция', place: 'ауд. 401' },
    { date: 'Вт, 02.07.2026', time: '09:00–10:30', topic: 'Базы данных', type: 'Практическое занятие', place: 'ауд. 401' },
  ],
  4: [
    { date: 'Пн, 10.07.2026', time: '09:00–10:30', topic: 'Английский язык', type: 'Практическое занятие', place: 'ауд. 501' },
    { date: 'Ср, 12.07.2026', time: '09:00–10:30', topic: 'Деловой этикет', type: 'Лекция', place: 'ауд. 501' },
  ],
}

export function ScheduleGroupPage() {
  const { groupId } = useParams<{ groupId: string }>()
  const id = Number(groupId)
  const name = groups[id] ?? 'Группа'
  const schedule = lessons[id] ?? []

  return (
    <KioskLayout title={name} backTo="/schedule">
      <div className="overflow-hidden rounded-[--radius-card] border border-divider">
        <div className="grid grid-cols-[160px_140px_1fr_180px_200px] gap-0 bg-[#F5F7FA] text-[18px] font-semibold text-text-body">
          <div className="border-r border-divider px-5 py-4">Дата</div>
          <div className="border-r border-divider px-5 py-4">Время</div>
          <div className="border-r border-divider px-5 py-4">Тема</div>
          <div className="border-r border-divider px-5 py-4">Вид занятия</div>
          <div className="px-5 py-4">Место</div>
        </div>
        {schedule.map((l, i) => (
          <div
            key={i}
            className="grid grid-cols-[160px_140px_1fr_180px_200px] gap-0 border-t border-divider text-[22px]"
          >
            <div className="border-r border-divider px-5 py-4 text-primary">{l.date}</div>
            <div className="border-r border-divider px-5 py-4 font-medium text-text-body">{l.time}</div>
            <div className="border-r border-divider px-5 py-4 font-semibold text-text-heading">{l.topic}</div>
            <div className="border-r border-divider px-5 py-4 text-text-body">{l.type}</div>
            <div className="px-5 py-4 text-text-body">{l.place}</div>
          </div>
        ))}
      </div>
    </KioskLayout>
  )
}
