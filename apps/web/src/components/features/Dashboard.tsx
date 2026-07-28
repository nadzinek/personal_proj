import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">No upcoming tasks</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">No classes scheduled for today</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>AI Study Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Generate a new study plan</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
