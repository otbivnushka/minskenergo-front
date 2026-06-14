import Logo from '../../assets/logo.svg'

export function Footer() {
  return (
    <footer className="flex h-50 shrink-0 items-center justify-between bg-primary-dark px-10">
      <img className="w-63" src={Logo} alt="logo" />
      <div>
        Fax: (+375 17) 215-21-11 E-mail: office@minskenergo.by Телефон горячей линии: (+375 17)
        325-02-95 Пн, Ср с 12.48 до 17.00 Пт с 12.48 до 16.00 Вт, Чт с 8.00 до 12.00
      </div>
      <div>р/с BY55AKBB30120000133550000000 ОАО «АСБ Беларусбанк» БИК AKBB BY2X</div>
    </footer>
  )
}
