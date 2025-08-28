import Home from '@/modules/Home/Home.jsx'
import { Provider } from 'react-redux'
import { store, persistor } from '@/redux/store.js'
import { PersistGate } from 'redux-persist/integration/react'
import 'weather-icons/css/weather-icons.min.css'
import 'nprogress/nprogress.css'
import './main.css'
import { SnackbarProvider } from 'notistack'

function App() {
  return (
    <Provider store={store}>
      <PersistGate
        loading={null}
        persistor={persistor}
      >
        <SnackbarProvider
          maxSnack={3}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          autoHideDuration={3000}
        >
          <Home />
        </SnackbarProvider>
      </PersistGate>
    </Provider>
  )
}

export default App
