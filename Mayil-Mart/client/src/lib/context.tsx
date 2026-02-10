import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import { authApi } from "./api";

// --- Auth Context ---
type UserRole = "user" | "admin" | null;

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  profileCompleted?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [_, setLocation] = useLocation();

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        const cachedUser = localStorage.getItem('user');
        
        if (token) {
          // First check if we have cached user data
          if (cachedUser) {
            try {
              const userData = JSON.parse(cachedUser);
              console.log('Restoring user from cache:', userData);
              setUser(userData);
            } catch (e) {
              console.error('Failed to parse cached user:', e);
            }
          }
          
          // Then try to get fresh data from server
          try {
            const response = await authApi.getMe();
            if (response.data?.user) {
              const userData: User = {
                id: response.data.user._id || response.data.user.id,
                email: response.data.user.email,
                name: response.data.user.name,
                role: response.data.user.role,
              };
              setUser(userData);
              localStorage.setItem('user', JSON.stringify(userData));
            }
          } catch (error) {
            console.error('Failed to fetch user from server:', error);
            // If we have cached user, that's OK - use it
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login(email, password);
      console.log('Full login response:', response);
      console.log('Response keys:', Object.keys(response));
      
      // The response should be { success: true, token, user }
      if (response.token && response.user) {
        localStorage.setItem('token', response.token);
        const userData = response.user;
        console.log('User data from response:', userData);
        console.log('User name:', userData.name);
        console.log('User email:', userData.email);
        
        const userState: User = {
          id: userData._id || userData.id,
          email: userData.email,
          name: userData.name || '',
          role: userData.role || 'user',
          profileCompleted: userData.profileCompleted || false,
        };
        console.log('Setting user state:', userState);
        setUser(userState);
        console.log('User state set in React');
        
        // Store user data in localStorage as backup
        localStorage.setItem('user', JSON.stringify(userState));
        console.log('User saved to localStorage');
        
        // Wait for state to update before redirecting
        // The user state will trigger a re-render and Navbar will get the updated user
        await new Promise(resolve => setTimeout(resolve, 50));
        
        // Redirect based on profile completion and role
        if (!userData.profileCompleted && userData.role !== 'admin') {
          setLocation('/profile?setupRequired=true');
        } else if (userData.role === 'admin') {
          setLocation('/admin');
        } else {
          setLocation('/');
        }
        
        return true;
      }
      console.error('Invalid response structure:', response);
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const response = await authApi.register(name, email, password);
      
      // The response should contain the user data and token
      if (response.data?.token && response.data?.user) {
        localStorage.setItem('token', response.data.token);
        const userData = response.data.user;
        
        const userState: User = {
          id: userData._id || '',
          email: userData.email || '',
          name: userData.name || '',
          role: userData.role || 'user',
          profileCompleted: userData.profileCompleted || false,
        };
        
        setUser(userState);
        localStorage.setItem('user', JSON.stringify(userState));
        
        // Redirect to profile completion page for new users
        await new Promise(resolve => setTimeout(resolve, 50));
        setLocation('/profile?setupRequired=true');
        return true;
      }
      
      throw new Error('Registration successful but no token or user data received');
    } catch (error: any) {
      console.error('Registration failed:', error);
      if (error.message?.includes('already exists') || error.message?.includes('Email already in use')) {
        throw new Error('An account with this email already exists. Please log in instead.');
      }
      throw new Error(error.message || 'Registration failed. Please try again later.');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setLocation("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

// --- Cart Context ---
export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: any, size: string) => void;
  removeFromCart: (productId: number, size: string) => void;
  updateQuantity: (productId: number, size: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (product: any, size: string) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { 
        productId: product.id, 
        name: product.name, 
        price: product.price, 
        image: product.image, 
        quantity: 1, 
        size 
      }];
    });
  };

  const removeFromCart = (productId: number, size: string) => {
    setItems((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  const updateQuantity = (productId: number, size: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const cartTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
