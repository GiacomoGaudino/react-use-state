import { useState } from 'react';
import languages from './data/languages';
import AppButton from './components/AppButton';
import AppCard from './components/AppCard';

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState(null)

  const handleSelectLanguage = (language) => {
    setSelectedLanguage(language);
  };

  return (
    <>
      <h1>Learn Web development</h1>
      <div className="container">
        <AppButton languages={languages} selectedLanguage={selectedLanguage} onSelect={handleSelectLanguage} />
        <AppCard language={selectedLanguage} />
      </div>
    </>
  )
}

export default App
