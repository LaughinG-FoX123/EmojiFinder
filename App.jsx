import './App.css'
import EmojiList from './components/EmojiList'

function App() {

  return (
    <>
      <header className="header">
        <h1>Emoji Finder</h1>
        <p>Find emoji by keywords</p>
        <input type="text" placeholder='Placeholder'/>
      </header>
      <EmojiList />
    </>
  )
}

export default App
