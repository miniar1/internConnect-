// components/StatsCards.js
const StatsCards = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$24,267',
      change: '+12.5%',
      icon: 'fas fa-dollar-sign',
      color: 'bg-green-500',
    },
    {
      title: 'New Customers',
      value: '1,258',
      change: '+3.2%',
      icon: 'fas fa-users',
      color: 'bg-blue-500',
    },
    {
      title: 'Active Users',
      value: '12,859',
      change: '+7.4%',
      icon: 'fas fa-user-check',
      color: 'bg-purple-500',
    },
    {
      title: 'Conversion Rate',
      value: '4.7%',
      change: '+1.8%',
      icon: 'fas fa-chart-line',
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">{stat.title}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              <p className="text-green-500 text-sm mt-2">{stat.change} from last week</p>
            </div>
            <div className={`${stat.color} text-white p-3 rounded-lg`}>
              <i className={stat.icon}></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;