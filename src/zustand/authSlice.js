import { create } from "zustand"
import { doc, setDoc } from 'firebase/firestore'
import { db, auth } from "../../firebase/firebase"
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "firebase/auth"
import toast from "react-hot-toast"

const useAuth = create((set) => ({
  user: null,
  loading: true,

  initAuth: () => {
    onAuthStateChanged(auth, (user) => {
      set({ user: user || null, loading: false })
    })
  },

  regesterHandeler: async (data, navigate) => {
    const { name, email, password, phoneNumber, location, gender } = data

    try {
      const userData = await createUserWithEmailAndPassword(auth, email, password)
      const user = userData.user

      await setDoc(doc(db, "users", user.uid), {
        name: name || "",
        email: email || "",
        phoneNumber: phoneNumber || "",
        location: location || "",
        gender: gender || ""
      })

      set({ user: user })

      toast.success("Account created successfully")
      navigate('/')
    } catch (error) {
      toast.error(error.message)
    }
  },

  loginHandeler: async (data, navigate) => {
    const { email, password } = data

    try {
      const userData = await signInWithEmailAndPassword(auth, email, password)
      set({ user: userData.user })

      toast.success("Welcome back")
      navigate("/")
    } catch (error) {
      toast.error("Invalid email or password")
    }
  },

  logout: async () => {
    await signOut(auth)
    set({ user: null })
    toast("Logged out")
  }
}))

export default useAuth
