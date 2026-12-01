import React, { createContext, useContext, useState, useEffect } from 'react';
import { TeacherProfile } from '../types/auth';

interface AuthContextType {
  user: TeacherProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithGmail: (email?: string, name?: string) => Promise<void>;
  loginWithEmail: (email: string, password: string, name?: string) => Promise<void>;
  loginWithPhone: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<TeacherProfile>) => void;
}

const STORAGE_KEY = 'urmi_assessment_teacher_auth';

export const DEFAULT_TEACHER: TeacherProfile = {
  id: 'teacher-urmi-01',
  name: 'Kalpesh Kumar',
  email: 'kumarkalpesh223@gmail.com',
  phone: '+91 98765 43210',
  role: 'Primary Teacher & Assessment Coordinator',
  school: 'URMI SCHOOL, SAMA',
  gradeBand: 'Grade 1st to 5th',
  department: 'Primary Academic Wing',
  employeeId: 'US-PRI-2024',
  joinedDate: 'June 2022',
  loginMethod: 'gmail',
  preferredBoard: 'CBSE',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<TeacherProfile | null>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          return JSON.parse(saved);
        }
      } catch (err) {
        console.error('Failed to parse saved user:', err);
      }
    }
    // Default authenticated session with teacher profile for smooth preview, but can log out anytime
    return DEFAULT_TEACHER;
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const loginWithGmail = async (email?: string, name?: string) => {
    setIsLoading(true);
    // Simulate brief network delay
    await new Promise((res) => setTimeout(res, 500));
    const targetEmail = email || 'kumarkalpesh223@gmail.com';
    const targetName = name || (targetEmail.includes('kalpesh') ? 'Kalpesh Kumar' : 'Primary Educator');

    const newUser: TeacherProfile = {
      ...DEFAULT_TEACHER,
      id: `usr-${Date.now()}`,
      name: targetName,
      email: targetEmail,
      loginMethod: 'gmail',
    };
    setUser(newUser);
    setIsLoading(false);
  };

  const loginWithEmail = async (email: string, _password: string, name?: string) => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 600));
    const derivedName = name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    const newUser: TeacherProfile = {
      ...DEFAULT_TEACHER,
      id: `usr-${Date.now()}`,
      name: derivedName,
      email: email,
      loginMethod: 'email',
    };
    setUser(newUser);
    setIsLoading(false);
  };

  const loginWithPhone = async (phone: string, _otp: string) => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 600));

    const newUser: TeacherProfile = {
      ...DEFAULT_TEACHER,
      id: `usr-${Date.now()}`,
      name: 'Kalpesh Kumar (Mobile)',
      phone: phone.startsWith('+') ? phone : `+91 ${phone}`,
      loginMethod: 'phone',
    };
    setUser(newUser);
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateProfile = (updates: Partial<TeacherProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        loginWithGmail,
        loginWithEmail,
        loginWithPhone,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
