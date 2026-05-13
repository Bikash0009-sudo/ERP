import React from "react";
import {
  Bell,
  BookOpen,
  Calendar,
  ClipboardList,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  Settings,
  User,
} from "lucide-react";

const StudentERP = () => {
  const cards = [
    {
      title: "Courses Enrolled",
      value: "6",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Attendance",
      value: "92%",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "CGPA",
      value: "8.45",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Outstanding Fees",
      value: "₹2,500",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const schedule = [
    {
      subject: "Data Structures",
      time: "09:00 AM - 10:00 AM",
    },
    {
      subject: "Database Management",
      time: "10:15 AM - 11:15 AM",
    },
    {
      subject: "Computer Networks",
      time: "02:00 PM - 03:00 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg hidden md:flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-blue-600">
            Student ERP
          </h1>
        </div>

        <nav className="flex-1 p-4 space-y-3">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <SidebarItem icon={<User size={20} />} label="Profile" />
          <SidebarItem icon={<BookOpen size={20} />} label="Academics" />
          <SidebarItem icon={<ClipboardList size={20} />} label="Assignments" />
          <SidebarItem icon={<Calendar size={20} />} label="Attendance" />
          <SidebarItem icon={<CreditCard size={20} />} label="Fees" />
          <SidebarItem icon={<MessageSquare size={20} />} label="Messages" />
          <SidebarItem icon={<Settings size={20} />} label="Settings" />
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Good Morning, Alex 👋
            </h2>
            <p className="text-gray-500">
              Welcome back! Have a productive day.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Bell className="text-gray-600 cursor-pointer" />
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow">
              <img
                src="https://i.pravatar.cc/40"
                alt="profile"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h4 className="font-semibold text-sm">Alex Johnson</h4>
                <p className="text-xs text-gray-500">B.Tech CSE</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-gray-500 text-sm">{card.title}</p>
                <h3 className="text-3xl font-bold mt-2">{card.value}</h3>
              </div>

              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center ${card.color}`}
              >
                <GraduationCap />
              </div>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schedule */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-semibold">
                Today's Schedule
              </h3>

              <button className="text-blue-600 text-sm font-medium">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div
                  key={index}
                  className="border rounded-xl p-4 flex justify-between items-center hover:bg-gray-50 transition"
                >
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {item.subject}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {item.time}
                    </p>
                  </div>

                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                    Upcoming
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-semibold">
                Announcements
              </h3>

              <button className="text-blue-600 text-sm font-medium">
                View All
              </button>
            </div>

            <div className="space-y-4">
              <Announcement
                title="Mid Semester Exams"
                desc="Exams start from 20 May."
              />

              <Announcement
                title="AI Workshop"
                desc="Register before Friday."
              />

              <Announcement
                title="Scholarship Applications"
                desc="Apply before 31 May."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label }) => {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 cursor-pointer transition">
      <div className="text-blue-600">{icon}</div>
      <span className="font-medium text-gray-700">{label}</span>
    </div>
  );
};

const Announcement = ({ title, desc }) => {
  return (
    <div className="border rounded-xl p-4 hover:bg-gray-50 transition">
      <h4 className="font-semibold text-gray-800">{title}</h4>
      <p className="text-sm text-gray-500 mt-1">{desc}</p>
    </div>
  );
};

export default StudentERP;