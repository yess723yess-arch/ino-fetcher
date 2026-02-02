import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { SchoolProvider } from './context/SchoolContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ClassSelection } from './pages/ClassSelection';
import { SectionManagement } from './pages/SectionManagement';
import { StudentList } from './pages/StudentList';

const App: React.FC = () => {
  return (
    <SchoolProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/classes" element={<ClassSelection />} />
            <Route path="/classes/:classId" element={<SectionManagement />} />
            <Route path="/classes/:classId/sections/:sectionId" element={<StudentList />} />
          </Routes>
        </Layout>
      </Router>
    </SchoolProvider>
  );
};

export default App;
