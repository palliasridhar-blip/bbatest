import React, { useState } from 'react';
import { Clock, TrendingUp, AlertCircle, BarChart3 } from 'lucide-react';

const TimeBudgetGame = () => {
  const TOTAL_SECONDS = 86400;
  const MANDATORY_SLEEP = 28800; // 8 hours
  const MANDATORY_ROUTINES = 7200; // 2 hours (bathing, eating, etc.)
  const MANDATORY_SCHOOL = 28800; // 8 hours
  const AVAILABLE_BUDGET = TOTAL_SECONDS - MANDATORY_SLEEP - MANDATORY_ROUTINES - MANDATORY_SCHOOL;

  const [activities, setActivities] = useState([
    { id: 1, name: 'Studies', amount: 0, category: 'productive', icon: '📚' },
    { id: 2, name: 'Hobbies', amount: 0, category: 'personal', icon: '🎨' },
    { id: 3, name: 'Exercise/Sports', amount: 0, category: 'health', icon: '⚽' },
    { id: 4, name: 'Chatting with Friends', amount: 0, category: 'social', icon: '💬' },
    { id: 5, name: 'Social Media', amount: 0, category: 'digital', icon: '📱' },
    { id: 6, name: 'Gaming', amount: 0, category: 'digital', icon: '🎮' },
    { id: 7, name: 'Helping at Home', amount: 0, category: 'productive', icon: '🏠' },
    { id: 8, name: 'Reading', amount: 0, category: 'personal', icon: '📖' },
    { id: 9, name: 'Family Time', amount: 0, category: 'social', icon: '👨‍👩‍👧' },
    { id: 10, name: 'All Others', amount: 0, category: 'personal', icon: '✨' },
  ]);

  const [showReflection, setShowReflection] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [gameStarted, setGameStarted] = useState(false);

  const totalSpent = activities.reduce((sum, activity) => sum + activity.amount, 0);
  const remaining = AVAILABLE_BUDGET - totalSpent;

  const handleAmountChange = (id, value) => {
    const numValue = parseInt(value) || 0;
    setActivities(activities.map(activity => 
      activity.id === id ? { ...activity, amount: numValue } : activity
    ));
  };

  const secondsToHours = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getReflectionInsights = () => {
    const categoryTotals = activities.reduce((acc, activity) => {
      acc[activity.category] = (acc[activity.category] || 0) + activity.amount;
      return acc;
    }, {});

    const insights = [];
    
    const productiveTime = (categoryTotals.productive || 0);
    const digitalTime = (categoryTotals.digital || 0);
    const personalTime = (categoryTotals.personal || 0);
    const socialTime = (categoryTotals.social || 0);

    if (productiveTime > digitalTime) {
      insights.push({ type: 'positive', text: 'Great! You prioritized productive activities over digital entertainment.' });
    } else if (digitalTime > productiveTime * 1.5) {
      insights.push({ type: 'caution', text: 'Consider: Your digital time significantly exceeds productive activities.' });
    }

    if (socialTime < 3600) {
      insights.push({ type: 'caution', text: 'Reflection: You allocated less than 1 hour for social connections. Relationships need nurturing!' });
    }

    if (personalTime > 7200) {
      insights.push({ type: 'positive', text: 'Excellent! You value personal growth and hobbies.' });
    }

    const studyActivity = activities.find(a => a.name === 'Studies');
    if (studyActivity && studyActivity.amount >= 10800) {
      insights.push({ type: 'positive', text: 'Strong commitment to studies - 3+ hours daily!' });
    }

    const exerciseActivity = activities.find(a => a.name === 'Exercise/Sports');
    if (exerciseActivity && exerciseActivity.amount < 1800) {
      insights.push({ type: 'caution', text: 'Health tip: Consider dedicating at least 30 minutes to physical activity.' });
    }

    return insights;
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-12 max-w-2xl w-full">
          <div className="text-center">
            <Clock className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-indigo-600 mb-4 sm:mb-6" />
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              Your Daily Time Budget
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8">
              Every day you get <span className="font-bold text-indigo-600">₹86,400</span>
            </p>
            <div className="bg-indigo-50 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
              <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4">
                But here's the catch: This isn't money - it's <strong>seconds</strong> in your day!
              </p>
              <p className="text-sm sm:text-md text-gray-600 mb-3">
                Each rupee = 1 second of your life. How will you invest it?
              </p>
              <div className="mt-4 p-3 sm:p-4 bg-white rounded-lg">
                <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-2">Mandatory Deductions:</p>
                <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
                  <li>• Sleep: 8 hours (₹28,800)</li>
                  <li>• School: 8 hours (₹28,800)</li>
                  <li>• Daily Routines: 2 hours (₹7,200)</li>
                  <li className="font-semibold text-green-600 mt-2">• Your Free Time: 6 hours (₹21,600)</li>
                </ul>
              </div>
            </div>
            <input
              type="text"
              placeholder="Enter your name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full px-4 sm:px-6 py-2 sm:py-3 border-2 border-indigo-200 rounded-lg mb-4 sm:mb-6 text-base sm:text-lg focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => playerName && setGameStarted(true)}
              disabled={!playerName}
              className="w-full bg-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
            >
              Start Planning My Day
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showReflection) {
    const insights = getReflectionInsights();
    const categoryTotals = activities.reduce((acc, activity) => {
      if (activity.amount > 0) {
        acc[activity.category] = (acc[activity.category] || 0) + activity.amount;
      }
      return acc;
    }, {});

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <BarChart3 className="text-purple-600 w-6 h-6 sm:w-8 sm:h-8" />
              <span className="text-xl sm:text-3xl">Your Time Investment Report</span>
            </h2>
            
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Hello {playerName}! Here's how you chose to spend your day:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-purple-600">{secondsToHours(MANDATORY_SLEEP)}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Sleep</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-orange-600">{secondsToHours(MANDATORY_SCHOOL)}</p>
                  <p className="text-xs sm:text-sm text-gray-600">School</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-blue-600">{secondsToHours(MANDATORY_ROUTINES)}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Routines</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-green-600">{secondsToHours(totalSpent)}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Your Choices</p>
                </div>
              </div>
            </div>

            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Activity Breakdown</h3>
              <div className="space-y-2 sm:space-y-3">
                {activities.filter(a => a.amount > 0).map(activity => (
                  <div key={activity.id} className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <span className="flex items-center gap-2">
                      <span className="text-xl sm:text-2xl">{activity.icon}</span>
                      <span className="font-medium text-sm sm:text-base">{activity.name}</span>
                    </span>
                    <div className="text-right">
                      <p className="font-bold text-base sm:text-lg">{secondsToHours(activity.amount)}</p>
                      <p className="text-xs sm:text-sm text-gray-500">{((activity.amount / TOTAL_SECONDS) * 100).toFixed(1)}% of day</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Category Summary</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {Object.entries(categoryTotals).map(([category, seconds]) => (
                  <div key={category} className="p-3 sm:p-4 bg-indigo-50 rounded-lg">
                    <p className="font-semibold capitalize text-indigo-800 text-sm sm:text-base">{category}</p>
                    <p className="text-xl sm:text-2xl font-bold text-indigo-600">{secondsToHours(seconds)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 sm:p-6 rounded-lg mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 flex items-center gap-2">
                <AlertCircle className="text-yellow-600 w-5 h-5 sm:w-6 sm:h-6" />
                Reflections & Insights
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {insights.map((insight, index) => (
                  <div 
                    key={index}
                    className={`p-2 sm:p-3 rounded-lg text-sm sm:text-base ${
                      insight.type === 'positive' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}
                  >
                    {insight.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 sm:p-6 rounded-xl">
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Remember:</h3>
              <p className="text-sm sm:text-lg mb-2">Time is your most valuable currency. Unlike money, you can't earn more time.</p>
              <p className="text-sm sm:text-lg">You get exactly 86,400 seconds each day - spend them wisely!</p>
            </div>

            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={() => setShowReflection(false)}
                className="flex-1 bg-indigo-600 text-white px-4 sm:px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Revise My Budget
              </button>
              <button
                onClick={() => {
                  setActivities(activities.map(a => ({ ...a, amount: 0 })));
                  setShowReflection(false);
                  setGameStarted(false);
                  setPlayerName('');
                }}
                className="flex-1 bg-gray-600 text-white px-4 sm:px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
              >
                Start Over
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Welcome, {playerName}! 👋
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
            Plan your day wisely. Each rupee represents one second of your life.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="bg-gradient-to-br from-red-100 to-red-200 p-4 sm:p-6 rounded-xl">
              <p className="text-xs sm:text-sm text-red-800 font-semibold mb-1">MANDATORY DEDUCTIONS</p>
              <p className="text-2xl sm:text-3xl font-bold text-red-700">₹{MANDATORY_SLEEP + MANDATORY_ROUTINES + MANDATORY_SCHOOL}</p>
              <p className="text-xs sm:text-sm text-red-600 mt-2">Sleep (8h) + School (8h) + Routines (2h)</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-green-200 p-4 sm:p-6 rounded-xl">
              <p className="text-xs sm:text-sm text-green-800 font-semibold mb-1">AVAILABLE BUDGET</p>
              <p className="text-2xl sm:text-3xl font-bold text-green-700">₹{AVAILABLE_BUDGET}</p>
              <p className="text-xs sm:text-sm text-green-600 mt-2">{secondsToHours(AVAILABLE_BUDGET)} to allocate</p>
            </div>
            
            <div className={`bg-gradient-to-br ${remaining >= 0 ? 'from-blue-100 to-blue-200' : 'from-orange-100 to-orange-200'} p-4 sm:p-6 rounded-xl`}>
              <p className="text-xs sm:text-sm font-semibold mb-1">{remaining >= 0 ? 'REMAINING' : 'OVERSPENT!'}</p>
              <p className={`text-2xl sm:text-3xl font-bold ${remaining >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>
                ₹{Math.abs(remaining)}
              </p>
              <p className="text-xs sm:text-sm mt-2">{secondsToHours(Math.abs(remaining))}</p>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 sm:p-4 mb-4 sm:mb-6">
            <p className="text-xs sm:text-sm text-yellow-800">
              <strong>Note:</strong> Think carefully about each activity. How much time do you really want to invest in it?
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center gap-2">
            <TrendingUp className="text-indigo-600 w-5 h-5 sm:w-6 sm:h-6" />
            Allocate Your Time Budget
          </h2>
          
          <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
            {activities.map(activity => (
              <div key={activity.id} className="flex items-center gap-2 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                <span className="text-2xl sm:text-3xl">{activity.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm sm:text-base truncate">{activity.name}</p>
                  <p className="text-xs sm:text-sm text-gray-500 capitalize">{activity.category}</p>
                </div>
                <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 sm:gap-3">
                  <input
                    type="number"
                    value={activity.amount || ''}
                    onChange={(e) => handleAmountChange(activity.id, e.target.value)}
                    placeholder="0"
                    className="w-20 sm:w-32 px-2 sm:px-4 py-1 sm:py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 text-sm sm:text-base"
                    min="0"
                    step="60"
                  />
                  <div className="text-right w-16 sm:w-24">
                    <p className="text-xs sm:text-sm font-semibold text-gray-700">
                      {activity.amount > 0 ? secondsToHours(activity.amount) : '-'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowReflection(true)}
            disabled={totalSpent === 0 || remaining < 0}
            className="w-full mt-6 sm:mt-8 bg-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            {remaining < 0 ? 'Please reduce your spending!' : totalSpent === 0 ? 'Allocate some time first!' : 'See My Time Report'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimeBudgetGame;