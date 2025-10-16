import { Info, Brain, Zap, Globe } from 'lucide-react';

function InfoSection() {
  return (
    <div className="bg-primary-100 rounded-xl shadow-lg p-6 border border-primary-200">
      <div className="flex items-center gap-2 mb-4">
        <Info className="w-5 h-5 text-primary-700" />
        <h3 className="text-xl font-bold text-primary-800">About</h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Brain className="w-5 h-5 text-primary-700 flex-shrink-0 mt-1" />
          <div>
            <p className="font-semibold text-primary-800 text-sm">AI-Powered</p>
            <p className="text-xs text-primary-300">
              Uses DistilBERT transformer model for accurate sentiment analysis
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-primary-700 flex-shrink-0 mt-1" />
          <div>
            <p className="font-semibold text-primary-800 text-sm">7-Point Scale</p>
            <p className="text-xs text-primary-300">
              Captures nuanced sentiment from -3 (Very Negative) to +3 (Very Positive)
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-primary-700 flex-shrink-0 mt-1" />
          <div>
            <p className="font-semibold text-primary-800 text-sm">Real-Time</p>
            <p className="text-xs text-primary-300">
              Instant analysis with confidence scores and probability distributions
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-primary-200 rounded-lg border border-primary-300">
        <p className="text-xs text-primary-800 leading-relaxed">
          <strong>How it works:</strong> This app uses a fine-tuned language model to analyze
          the sentiment of movie reviews. It goes beyond simple positive/negative classification
          by providing a nuanced 7-point scale.
        </p>
      </div>

      <div className="mt-4 p-4 bg-primary-200 rounded-lg border border-primary-300">
        <p className="text-xs text-primary-800">
          <strong>Tech Stack:</strong> React, FastAPI, PyTorch, Transformers, Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default InfoSection;
