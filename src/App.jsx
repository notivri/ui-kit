import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { ToastProvider } from './context/ToastContext'
import { Layout } from './components/layout/Layout'
import { ButtonPage } from './pages/ButtonPage'
import { InputPage } from './pages/InputPage'
import { SelectPage } from './pages/SelectPage'
import { CheckboxPage } from './pages/CheckboxPage'
import { SwitchPage } from './pages/SwitchPage'
import { BadgePage } from './pages/BadgePage'
import { AvatarPage } from './pages/AvatarPage'
import { CardPage } from './pages/CardPage'
import { AlertPage } from './pages/AlertPage'
import { ProgressPage } from './pages/ProgressPage'
import { SkeletonPage } from './pages/SkeletonPage'
import { TabsPage } from './pages/TabsPage'
import { AccordionPage } from './pages/AccordionPage'
import { ModalPage } from './pages/ModalPage'
import { TablePage } from './pages/TablePage'
import { DropdownPage } from './pages/DropdownPage'
import { TooltipPage } from './pages/TooltipPage'
import { ToastPage } from './pages/ToastPage'

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/button" replace />} />
              <Route path="/button" element={<ButtonPage />} />
              <Route path="/input" element={<InputPage />} />
              <Route path="/select" element={<SelectPage />} />
              <Route path="/checkbox" element={<CheckboxPage />} />
              <Route path="/switch" element={<SwitchPage />} />
              <Route path="/badge" element={<BadgePage />} />
              <Route path="/avatar" element={<AvatarPage />} />
              <Route path="/card" element={<CardPage />} />
              <Route path="/alert" element={<AlertPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/skeleton" element={<SkeletonPage />} />
              <Route path="/tabs" element={<TabsPage />} />
              <Route path="/accordion" element={<AccordionPage />} />
              <Route path="/modal" element={<ModalPage />} />
              <Route path="/table" element={<TablePage />} />
              <Route path="/dropdown" element={<DropdownPage />} />
              <Route path="/tooltip" element={<TooltipPage />} />
              <Route path="/toast" element={<ToastPage />} />
              <Route path="*" element={<Navigate to="/button" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  )
}
