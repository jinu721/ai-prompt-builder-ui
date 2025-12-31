import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Wand2, 
  Copy, 
  Download, 
  Sparkles, 
  RefreshCw,
  Settings,
  Palette,
  Volume2,
  Target,
  FileText
} from 'lucide-react'

function App() {
  const [prompt, setPrompt] = useState('')
  const [tone, setTone] = useState('professional')
  const [style, setStyle] = useState('creative')
  const [length, setLength] = useState('medium')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedPrompt, setGeneratedPrompt] = useState('')

  const tones = [
    { id: 'professional', label: 'Professional', icon: '💼' },
    { id: 'casual', label: 'Casual', icon: '😊' },
    { id: 'friendly', label: 'Friendly', icon: '🤝' },
    { id: 'formal', label: 'Formal', icon: '🎩' },
    { id: 'humorous', label: 'Humorous', icon: '😄' }
  ]

  const styles = [
    { id: 'creative', label: 'Creative', icon: '🎨' },
    { id: 'analytical', label: 'Analytical', icon: '📊' },
    { id: 'descriptive', label: 'Descriptive', icon: '📝' },
    { id: 'persuasive', label: 'Persuasive', icon: '🎯' },
    { id: 'technical', label: 'Technical', icon: '⚙️' }
  ]

  const lengths = [
    { id: 'short', label: 'Short', description: '1-2 sentences' },
    { id: 'medium', label: 'Medium', description: '3-5 sentences' },
    { id: 'long', label: 'Long', description: '6+ sentences' }
  ]

  const handleGenerate = async () => {
    setIsGenerating(true)
    
    setTimeout(() => {
      const samplePrompts = [
        `Create a ${tone} and ${style} response about "${prompt}" in ${length} format. Focus on clarity and engagement while maintaining the specified tone throughout.`,
        `Generate ${length} content with a ${tone} tone and ${style} approach for: "${prompt}". Ensure the output matches the requested style and length parameters.`,
        `Develop a ${style} piece about "${prompt}" using a ${tone} voice. Keep it ${length} and make sure it resonates with the intended audience.`
      ]
      
      setGeneratedPrompt(samplePrompts[Math.floor(Math.random() * samplePrompts.length)])
      setIsGenerating(false)
    }, 2000)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Wand2 className="text-purple-600 mr-3" size={32} />
            <h1 className="text-4xl font-bold text-gray-900">AI Prompt Builder</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Craft perfect prompts with precision and creativity
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <FileText className="text-blue-600 mr-2" size={20} />
                <h2 className="text-xl font-semibold text-gray-900">Your Prompt</h2>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to create..."
                className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Volume2 className="text-green-600 mr-2" size={20} />
                <h3 className="text-lg font-semibold text-gray-900">Tone</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {tones.map((toneOption) => (
                  <motion.button
                    key={toneOption.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setTone(toneOption.id)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      tone === toneOption.id
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <div className="text-lg mb-1">{toneOption.icon}</div>
                    <div className="text-sm font-medium">{toneOption.label}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Palette className="text-orange-600 mr-2" size={20} />
                <h3 className="text-lg font-semibold text-gray-900">Style</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {styles.map((styleOption) => (
                  <motion.button
                    key={styleOption.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStyle(styleOption.id)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      style === styleOption.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <div className="text-lg mb-1">{styleOption.icon}</div>
                    <div className="text-sm font-medium">{styleOption.label}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Target className="text-red-600 mr-2" size={20} />
                <h3 className="text-lg font-semibold text-gray-900">Length</h3>
              </div>
              <div className="space-y-3">
                {lengths.map((lengthOption) => (
                  <motion.button
                    key={lengthOption.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setLength(lengthOption.id)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      length === lengthOption.id
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`font-medium ${length === lengthOption.id ? 'text-indigo-700' : 'text-gray-900'}`}>
                      {lengthOption.label}
                    </div>
                    <div className={`text-sm ${length === lengthOption.id ? 'text-indigo-600' : 'text-gray-500'}`}>
                      {lengthOption.description}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <div className="flex items-center justify-center">
                  <RefreshCw className="animate-spin mr-2" size={20} />
                  Generating...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Sparkles className="mr-2" size={20} />
                  Generate Prompt
                </div>
              )}
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Generated Prompt</h2>
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={copyToClipboard}
                  disabled={!generatedPrompt}
                  className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Copy size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={!generatedPrompt}
                  className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download size={20} />
                </motion.button>
              </div>
            </div>

            <div className="min-h-[400px] bg-gray-50 rounded-xl p-6 border-2 border-dashed border-gray-200">
              {generatedPrompt ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="prose prose-gray max-w-none"
                >
                  <p className="text-gray-800 leading-relaxed text-lg">
                    {generatedPrompt}
                  </p>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <Wand2 size={48} className="mb-4" />
                  <p className="text-lg font-medium">Your generated prompt will appear here</p>
                  <p className="text-sm">Fill in the details and click generate</p>
                </div>
              )}
            </div>

            {generatedPrompt && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200"
              >
                <div className="flex items-center text-green-700 mb-2">
                  <Sparkles size={16} className="mr-2" />
                  <span className="font-medium">Prompt Generated Successfully!</span>
                </div>
                <p className="text-green-600 text-sm">
                  Your prompt has been crafted with a {tone} tone, {style} style, and {length} length.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default App