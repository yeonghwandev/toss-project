// App.jsx 예시
import Header from './components/Header/Header';
import Main from './pages/Main/Main';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <BrowserRouter>
      <Header />
      
      {/* 푸터 높이(65px)만큼 바닥에 여백을 줘야 본문이 안 가려져요! */}
      <main style={{ paddingBottom: '65px' }}> 
        <Routes>
          <Route path="/" element={<Main />} />
        </Routes>
      </main>

      <Footer /> {/* 2. 푸터 배치! */}
    </BrowserRouter>
  );
}


export default App;