export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold mb-4">StudySync AI</h1>
        <p className="text-xl text-gray-600 mb-8">
          AI-Powered Student Productivity Platform
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">Schedule Management</h2>
            <p className="text-gray-600">Manage your class schedules and study sessions</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">Task Tracking</h2>
            <p className="text-gray-600">Track assignments and deadlines with AI insights</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">AI Study Plans</h2>
            <p className="text-gray-600">Get personalized study plans powered by AI</p>
          </div>
        </div>
      </div>
    </main>
  )
}
