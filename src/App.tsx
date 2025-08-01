import { Provider } from 'react-redux'
import Body from './components/body'
import { appstore } from './utils/appstore'

function App() {

  return (
    <Provider store={appstore}>
      <div className="min-h-screen font-sans">
        <Body/>
      </div>
    </Provider>
  )
}

export default App
