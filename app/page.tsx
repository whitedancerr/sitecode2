"use client"

import { useState } from "react"
import {
  Settings,
  Share2,
  FileText,
  Users,
  UserPlus,
  Heart,
  Mail,
  Globe,
  Calendar,
  Github,
  Linkedin,
  Image as ImageIcon,
  Folder,
  Bookmark,
} from "lucide-react"

export default function UserProfilePage() {
  const [activeTab, setActiveTab] = useState("posts")

  const tabs = [
    { key: "posts", label: "Все посты", icon: FileText },
    { key: "media", label: "Медиа", icon: ImageIcon },
    { key: "docs", label: "Документы", icon: Folder },
    { key: "favorites", label: "Избранное", icon: Bookmark },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <main className="flex-1 max-w-6xl mx-auto px-6 py-10 space-y-10">

        {/* 1. ШАПКА ПРОФИЛЯ */}
        <section className="bg-white p-8 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between gap-8">

          {/* Аватар + информация */}
          <div className="flex gap-6">
            <div className="h-28 w-28 rounded-full overflow-hidden shadow">
              <img
                src="/ava.jpg"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Кирилл Петров</h1>
              <p className="text-gray-600">Системный администратор</p>
              <p className="text-gray-500 text-sm">@kirillpe</p>
              <p className="text-gray-700 max-w-xl text-sm">
                Системный администратор с опытом работы в настройке серверной
                инфраструктуры, сетевого оборудования и обеспечении стабильной
                работы корпоративных IT-систем.
              </p>
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="flex items-start gap-3">
            <button className="px-4 py-2 bg-black text-white rounded-xl text-sm">
              Редактировать
            </button>

            <button className="px-4 py-2 border rounded-xl text-sm flex items-center gap-2">
              <Share2 size={16} />
              Поделиться
            </button>

            <button className="p-2 border rounded-xl">
              <Settings size={18} />
            </button>
          </div>
        </section>

        {/* 2. БЛОК СТАТИСТИКИ */}
        <section className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between text-center">
            {[
              { label: "Публикации", value: "4", icon: FileText },
              { label: "Подписчики", value: "89", icon: Users },
              { label: "Подписки", value: "21", icon: UserPlus },
              { label: "Лайки", value: "376", icon: Heart },
            ].map((item) => (
              <div key={item.label} className="flex-1 space-y-2">
                <item.icon className="mx-auto text-gray-500" size={20} />
                <div className="text-xl font-semibold">{item.value}</div>
                <div className="text-sm text-gray-500">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. СЕКЦИЯ "О СЕБЕ" */}
        <section className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
          <h2 className="text-xl font-semibold">О себе</h2>

          {/* Биография */}
          <p className="text-gray-700 text-sm leading-relaxed">
            Работаю системным администратором, занимаюсь
            обслуживанием серверов на базе Windows и Linux, настройкой
            локальных сетей, VPN, резервного копирования и мониторинга
            инфраструктуры. Стремлюсь развиваться в направлении DevOps и
            автоматизации процессов.
          </p>

          {/* Навыки */}
          <div>
            <h3 className="font-medium mb-3">Навыки</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Windows Server",
                "Linux",
                "Active Directory",
                "TCP/IP",
                "VPN",
                "Docker",
                "Bash",
                "Zabbix",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-gray-100 text-sm rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Контактная информация */}
          <div>
            <h3 className="font-medium mb-3">Контактная информация</h3>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                kirillpedev@gmail.com
              </div>
              <div className="flex items-center gap-2">
                <Globe size={16} />
                www.kirillpe.dev
              </div>
              <div className="flex items-center gap-2">
                <Github size={16} />
                github.com/kirillpedev
              </div>
              <div className="flex items-center gap-2">
                <Linkedin size={16} />
                linkedin.com/in/kirillpe
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                Зарегистрирован: Январь 2026
              </div>
            </div>
          </div>
        </section>

        {/* 4. НАВИГАЦИЯ ПО КОНТЕНТУ (ТАБЫ) */}
        <section className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
          <div className="flex gap-6 border-b pb-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 pb-2 text-sm ${activeTab === tab.key
                  ? "border-b-2 border-black font-medium"
                  : "text-gray-500"
                  }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Контент табов */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* ВСЕ ПОСТЫ */}
            {activeTab === "posts" && (
              <>
                {[
                  {
                    title: "Настройка доменной структуры в Active Directory",
                    desc: "Развернул новый контроллер домена и настроил политики безопасности для 120+ пользователей.",
                    date: "12 февраля 2026",
                  },
                  {
                    title: "Развертывание VPN-сервера на базе WireGuard",
                    desc: "Организовал безопасный удалённый доступ для сотрудников компании.",
                    date: "28 января 2026",
                  },
                  {
                    title: "Автоматизация резервного копирования",
                    desc: "Настроил ежедневные бэкапы серверов через rsync и cron.",
                    date: "15 января 2026",
                  },
                  {
                    title: "Оптимизация работы VPN-сервера",
                    desc: "Снизил нагрузку на сервер и ускорил подключение удалённых сотрудников на 30%.",
                    date: "20 февраля 2026",
                  }
                ].map((post, i) => (
                  <div key={i} className="border rounded-xl p-5 space-y-2 hover:shadow-sm transition">
                    <h3 className="font-semibold">{post.title}</h3>
                    <p className="text-sm text-gray-600">{post.desc}</p>
                    <p className="text-xs text-gray-400">{post.date}</p>
                  </div>
                ))}
              </>
            )}

            {/* МЕДИА */}
            {activeTab === "media" && (
              <div className="grid md:grid-cols-2 gap-6 w-260">
                {[
                  { src: "/serv.jpg", caption: "Фото серверной стойки после модернизации" },
                  { src: "/set.png", caption: "Схема сетевой инфраструктуры офиса" },
                  { src: "/dia.png", caption: "Диаграмма отказоустойчивой архитектуры" },
                  { src: "/nas.jpeg", caption: "Фото нового NAS-хранилища" },
                ].map((item, i) => (
                  <div key={i} className="border rounded-xl overflow-hidden shadow-sm">
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="h-40 w-full object-cover"
                    />
                    <p className="p-3 text-sm text-gray-700">{item.caption}</p>
                  </div>
                ))}
              </div>
            )}

            {/* ДОКУМЕНТЫ */}
            {activeTab === "docs" && (
              <>
                {[
                  {
                    name: "Регламент резервного копирования.pdf",
                    size: "1.2 MB",
                  },
                  {
                    name: "Политика информационной безопасности.docx",
                    size: "850 KB",
                  },
                  {
                    name: "Схема сетевой инфраструктуры.vsdx",
                    size: "2.4 MB",
                  },
                  {
                    name: "Схема сетевой инфраструктуры (дополнительно).vsdx",
                    size: "2.4 MB",
                  },
                ].map((doc, i) => (
                  <div key={i} className="border rounded-xl p-5 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-sm">{doc.name}</p>
                      <p className="text-xs text-gray-400">{doc.size}</p>
                    </div>
                    <button className="text-sm text-black underline">
                      Скачать
                    </button>
                  </div>
                ))}
              </>
            )}

            {/* ИЗБРАННОЕ */}
            {activeTab === "favorites" && (
              <>
                {[
                  "Docker Best Practices для продакшена",
                  "Linux Hardening Checklist",
                  "Настройка мониторинга через Zabbix",
                  "Troubleshooting сетевых проблем: пошаговый гайд",
                ].map((fav, i) => (
                  <div key={i} className="border rounded-xl p-5">
                    <p className="text-sm">{fav}</p>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>
      </main>
      {/* 5. ПОДВАЛ */}
      <footer className="border-t bg-white py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">

          {/* Логотип + копирайт */}
          <div className="flex items-center gap-4">
            <span className="font-semibold">KIRILLPE</span>
            <span className="text-gray-600">
              © 2026 KIRILLPE. Все права защищены
            </span>
          </div>

          {/* Разделитель */}
          <div className="hidden md:block h-6 w-px bg-gray-300" />

          {/* Основные ссылки */}
          <div className="flex gap-6">
            <a href="#">О нас</a>
            <a href="#">Поддержка</a>
            <a href="#">Блог</a>
            <a href="#">Вакансии</a>
          </div>

          {/* Разделитель */}
          <div className="hidden md:block h-6 w-px bg-gray-300" />

          {/* Политика + соцсети */}
          <div className="flex items-center gap-6">
            <div className="flex gap-4 text-gray-500">
              <a href="#">Конфиденциальность</a>
              <a href="#">Условия использования</a>
            </div>

            <div className="flex gap-3 text-gray-600">
              <Github size={18} />
              <Linkedin size={18} />
            </div>
          </div>
        </div>
      </footer>

    </div>

  )
}