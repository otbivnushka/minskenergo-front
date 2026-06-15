import { useState } from 'react'
import { ScrollText, Users, Activity, Award, ChevronDown } from 'lucide-react'
import { KioskLayout } from '../widgets/KioskLayout'
import clsx from 'clsx'

const sections = [
  {
    icon: ScrollText,
    title: 'История',
    text: `<h1>Заголовок большой статьи</h1><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p><p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p><img src="https://web.minskenergo.by/wp-content/uploads/2026/03/2.jpg" alt="Изображение 1"><h2>Раздел 1</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.</p><p>Donec eu libero sit amet quam egestas semper. Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra.</p><ul><li>Первый пункт списка</li><li>Второй пункт списка</li><li>Третий пункт списка</li><li>Четвертый пункт списка</li><li>Пятый пункт списка</li></ul><img src="https://web.minskenergo.by/wp-content/uploads/2026/03/2.jpg" alt="Изображение 2"><h2>Раздел 2</h2><p>Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo. Maecenas malesuada. Praesent congue erat at massa. Sed cursus turpis vitae tortor.</p><p>Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue.</p><blockquote>«Это пример цитаты внутри статьи. Она используется как рыба для заполнения контента.»</blockquote><p>Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus.</p><img src="https://web.minskenergo.by/wp-content/uploads/2026/03/2.jpg" alt="Изображение 3"><h2>Раздел 3</h2><p>Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt.</p><p>Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales.</p><h3>Подраздел</h3><p>Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p><ol><li>Шаг номер один.</li><li>Шаг номер два.</li><li>Шаг номер три.</li><li>Шаг номер четыре.</li><li>Шаг номер пять.</li></ol><img src="https://web.minskenergo.by/wp-content/uploads/2026/03/2.jpg" alt="Изображение 4"><h2>Заключение</h2><p>Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim.</p><p>Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.</p><img src="https://web.minskenergo.by/wp-content/uploads/2026/03/2.jpg" alt="Изображение 5"><p>Конец статьи. Этот текст используется исключительно как тестовое наполнение страницы.</p>`,
  },
  {
    icon: Users,
    title: 'Руководство',
    text: 'Директор — Иванов Иван Иванович\nЗам. директора по учебной работе — Петрова Анна Сергеевна\nГлавный инженер — Сидоров Павел Викторович',
  },
  {
    icon: Activity,
    title: 'Виды деятельности',
    text: '• Повышение квалификации руководителей и специалистов\n• Переподготовка кадров\n• Проведение семинаров и тренингов\n• Профессиональное обучение рабочих',
  },
  {
    icon: Award,
    title: 'Достижения',
    text: '• Сертификат соответствия СТБ ISO 9001-2015\n• Победитель республиканского конкурса «Лучший учебный центр» (2023)\n• Аккредитация Министерства образования РБ',
  },
]

export function AboutPage() {
  const [open, setOpen] = useState<number>(0)

  return (
    <KioskLayout title="Об организации" backTo="/">
      <div className="min-h-full flex justify-center items-center">
        <div className="h-min max-h-350 flex flex-col rounded-card border border-divider">
          {sections.map((s, i) => {
            const isOpen = open === i
            return (
              <div key={s.title} className="overflow-hidden border-b border-divider last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="flex w-full items-center gap-4 px-6 py-5 active:bg-[#F0F4FA] transition-colors duration-150"
                >
                  <div className="flex h-12.5 w-12.5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <s.icon size={26} strokeWidth={1.8} />
                  </div>
                  <h2 className="flex-1 text-left text-[28px] font-semibold text-text-heading">
                    {s.title}
                  </h2>
                  <ChevronDown
                    size={32}
                    strokeWidth={2}
                    className={`shrink-0 text-text-body transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={clsx(
                    'grid transition-all duration-300 ease-in-out',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <div
                      dangerouslySetInnerHTML={{ __html: s.text }}
                      className="scrollbar-kiosk max-h-350 overflow-y-auto p-6"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </KioskLayout>
  )
}
