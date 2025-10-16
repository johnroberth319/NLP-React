import { Film, Activity } from 'lucide-react';

function Header({ apiStatus }) {
  return (
    <header className="text-center text-primary-100">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Film className="w-12 h-12 text-primary-700" />
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-700 to-primary-800 bg-clip-text text-transparent">
          Sentiment Analyzer
        </h1>
      </div>

      <p className="text-xl text-primary-300 mb-4">
        Analyze movie reviews on a 7-point sentiment scale
      </p>

      <div className="flex items-center justify-center gap-2 text-sm">
        <Activity className={`w-4 h-4 ${
          apiStatus === 'connected' ? 'text-green-400' :
          apiStatus === 'disconnected' ? 'text-red-400' :
          'text-yellow-400'
        }`} />
        <span className={`${
          apiStatus === 'connected' ? 'text-green-300' :
          apiStatus === 'disconnected' ? 'text-red-300' :
          'text-yellow-300'
        }`}>
          {apiStatus === 'connected' && 'AI Model Ready'}
          {apiStatus === 'disconnected' && 'API Disconnected'}
          {apiStatus === 'checking' && 'Connecting...'}
        </span>
      </div>

      <div className="mt-6 bg-primary-100 rounded-lg shadow-lg p-4 max-w-3xl mx-auto border border-primary-200">
        <div className="grid grid-cols-7 gap-2 text-center text-xs">
          {[
            { score: '-3', emoji: '😢', label: 'Very Negative' },
            { score: '-2', emoji: '😞', label: 'Negative' },
            { score: '-1', emoji: '😐', label: 'Slightly Negative' },
            { score: '0', emoji: '😶', label: 'Neutral' },
            { score: '+1', emoji: '🙂', label: 'Slightly Positive' },
            { score: '+2', emoji: '😊', label: 'Positive' },
            { score: '+3', emoji: '🤩', label: 'Very Positive' },
          ].map((item) => (
            <div key={item.score} className="flex flex-col items-center">
              <span className="text-2xl mb-1">{item.emoji}</span>
              <span className="font-semibold text-primary-700">{item.score}</span>
              <span className="text-primary-600 hidden sm:block">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;