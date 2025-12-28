import { Users, UserCheck, UserPlus, TrendingUp } from 'lucide-react';

interface DashboardProps {
  stats: {
    total: number;
    new: number;
    contacted: number;
    qualified: number;
    enrolled: number;
    lost: number;
  };
}

export function Dashboard({ stats }: DashboardProps) {
  const cards = [
    {
      title: 'Total Leads',
      value: stats.total,
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'New Leads',
      value: stats.new,
      icon: UserPlus,
      color: 'bg-green-500',
    },
    {
      title: 'Contacted',
      value: stats.contacted,
      icon: UserCheck,
      color: 'bg-yellow-500',
    },
    {
      title: 'Enrolled',
      value: stats.enrolled,
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
              </div>
              <div className={`${card.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
