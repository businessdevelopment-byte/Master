import React, { useState } from "react";
import { useAuthStore } from "../../store/authStore";
import { Video, Play, Users, User, Check } from "lucide-react";

const VIDEOS = {
  admin: "https://www.youtube.com/embed/Ia_0Xj2ysRE?autoplay=1&rel=0",
  user: "https://www.youtube.com/embed/QRakbr1TcNA?autoplay=1&rel=0",
};

const ADMIN_TOPICS = [
  "Managing user accounts and permissions",
  "Creating and assigning tasks to team members",
  "Monitoring dashboard performance",
  "Reviewing checklist and delegation progress",
];

const USER_TOPICS = [
  "Navigating dashboard sections",
  "Completing assigned checklist tasks",
  "Using quick task and delegation flows",
  "Updating task status and progress",
];

export default function VSnapTrainingVideo() {
  const { user } = useAuthStore();
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";
  const [playing, setPlaying] = useState(false);
  const topics = isAdmin ? ADMIN_TOPICS : USER_TOPICS;
  const embedUrl = isAdmin ? VIDEOS.admin : VIDEOS.user;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-violet-50 rounded-xl">
              <Video className="w-6 h-6 text-violet-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Training Video</h1>
              <p className="text-sm text-gray-500 mt-0.5">Tutorial and guidance for using the system.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 text-sm font-medium text-gray-700">
            {isAdmin ? <Users size={15} /> : <User size={15} />}
            {user?.username} ({isAdmin ? "Admin" : "User"})
          </div>
        </div>

        {/* Guide list */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900">{isAdmin ? "Admin Guide" : "User Guide"}</h2>
          <p className="text-sm text-gray-400 mt-0.5 mb-4">Play the relevant tutorial for your role.</p>
          <div className="space-y-2">
            {topics.map((topic, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <div className="w-5 h-5 rounded-full bg-violet-50 border border-violet-200 flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-violet-600" />
                </div>
                <span className="text-sm text-gray-700">{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Video Player */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">{isAdmin ? "Admin Tutorial" : "User Tutorial"}</h2>
            {!playing && (
              <button onClick={() => setPlaying(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors">
                <Play size={14} /> Play Video
              </button>
            )}
          </div>

          {playing ? (
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src={embedUrl}
                title="Training Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-gray-50 gap-4">
              <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center">
                <Play className="w-7 h-7 text-violet-600 ml-1" />
              </div>
              <p className="text-sm text-gray-500">Click <strong>Play Video</strong> to start the tutorial</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
