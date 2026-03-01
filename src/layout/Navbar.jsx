import React from 'react'
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { HiShoppingBag } from "react-icons/hi2"
import { IoPersonCircleSharp } from "react-icons/io5"
import { PiHeartStraightDuotone } from "react-icons/pi"
import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../zustand/authSlice'
import useThemeStore from '../zustand/themeSlice'

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar() {
  const navigate = useNavigate()
  const user = useAuth(state => state.user)
  const logout = useAuth(state => state.logout)
  const loading = useAuth(state => state.loading)

  const { theme, toggleTheme } = useThemeStore()

  if (loading) return null

  const handleLogout = async () => {
    await logout()
    navigate("/")
  }

  const navPaths = ["/", "/women", "/men", "/shop", "/about"]
  const navNames = ["Home", "Women", "Men", "Shop", "About"]

  return (
    <Disclosure as="nav" className="relative nav after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-yellow-950/20">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">

          {/* mobile menu button */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-yellow-950 hover:bg-yellow-950/10 cursor-pointer">
              <Bars3Icon className="block h-6 w-6 group-data-open:hidden" />
              <XMarkIcon className="hidden h-6 w-6 group-data-open:block" />
            </DisclosureButton>
          </div>

          {/* logo + links */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center cursor-pointer" onClick={()=>navigate("/")}>
              <p className='text-3xl font-bold text-yellow-950'>Joïe</p>
            </div>

            <div className="hidden sm:ml-6 sm:block">
              <div className="flex ml-24 space-x-4">
                <ul className='flex gap-2.5 mt-1 justify-center items-center'>
                  {navPaths.map((path, i) => (
                    <li key={path}>
                      <NavLink
                        to={path}
                        className={({ isActive }) =>
                          classNames(
                            isActive ? 'bg-yellow-950 text-white' : 'text-black hover:text-yellow-900',
                            'rounded-md px-3 py-2 text-sm font-medium transition'
                          )
                        }
                      >
                        {navNames[i]}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:ml-6 sm:pr-0">
            <div className='mr-8 hidden sm:flex'>
              <NavLink to="/salla" className="mr-3.5 text-yellow-950 text-[20px] hover:text-yellow-900">
                <HiShoppingBag />
              </NavLink>
              <NavLink to="/liked" className="mr-3.5 text-yellow-950 text-[20px] hover:text-yellow-900">
                <PiHeartStraightDuotone />
              </NavLink>
            </div>

            {user ? (
              <Menu as="div" className="relative ml-3">
                <MenuButton className="relative flex items-center gap-2 rounded-full p-1 text-yellow-950 text-[20px] hover:text-yellow-900 transition">
                  <IoPersonCircleSharp className='text-[26px]' />
                  <span className="hidden sm:inline text-sm font-semibold text-black">
                    Hello, {user.displayName || user.email.split("@")[0]}
                  </span>
                </MenuButton>
                <MenuItems className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-2xl bg-white shadow-lg border border-yellow-950/10 p-1">
                  <MenuItem>
                    <button
                      onClick={toggleTheme}
                      className="block w-full text-left px-4 py-2 text-sm text-yellow-950 hover:bg-yellow-50 rounded-lg transition"
                    >
                      Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
                    </button>
                  </MenuItem>

                  <MenuItem>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      Logout
                    </button>
                  </MenuItem>
                </MenuItems>
              </Menu>
            ) : (
              <div className="flex items-center gap-2 text-sm font-medium">
                <NavLink
                  to="/register"
                  className="text-yellow-950 hover:text-yellow-900 transition"
                >
                  Register
                </NavLink>
                <span className="text-gray-400">|</span>
                <NavLink
                  to="/login"
                  className="text-yellow-950 hover:text-yellow-900 transition"
                >
                  Login
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navPaths.map((path, i) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                classNames(
                  isActive ? 'bg-yellow-950 text-white' : 'text-black hover:text-yellow-900',
                  'block rounded-md px-3 py-2 text-base font-medium'
                )
              }
            >
              {navNames[i]}
            </NavLink>
          ))}

          {user && (
            <button
              onClick={toggleTheme}
              className="w-full text-left px-3 py-2 text-sm text-yellow-950 hover:bg-yellow-50 rounded-lg mt-2"
            >
              Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
            </button>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg mt-1"
            >
              Logout
            </button>
          )}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}