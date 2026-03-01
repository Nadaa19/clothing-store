import React, { useState } from 'react'
import img1 from '../../assets/images/pic.jpg'
import {
  TextField,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  Button,
  CircularProgress
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import LoginSchema from '../../validation/LoginValidation'
import { FaEye, FaEyeSlash } from "react-icons/fa"
import useAuth from '../../zustand/authSlice'
import { useNavigate } from 'react-router-dom'

export default function Login() {

  const navigate = useNavigate()
  const loginHandeler = useAuth(s => s.loginHandeler)

  const [isVisible, setIsVisible] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(LoginSchema),
    mode: "all"
  })

  const formHandeler = async (data) => {
    await loginHandeler(data, navigate)
  }

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 min-h-screen'>

      <div className='hidden md:block'>
        <img src={img1} alt="" className='h-full w-full object-cover' />
      </div>

      <div className='bg-zinc-50 flex items-center'>
        <div className='container mx-auto px-6 md:px-20'>

          <h1 className='text-center text-3xl text-amber-950 font-bold mb-6'>
            Welcome Back
          </h1>

          <form
            onSubmit={handleSubmit(formHandeler)}
            className='border border-gray-300 rounded-2xl shadow p-10 flex flex-col gap-5 bg-white'
          >

            <div>
              <p>Email</p>
              <TextField
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth
              />
            </div>

            <div>
              <p>Password</p>
              <TextField
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
                type={isVisible ? "text" : "password"}
                fullWidth
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setIsVisible(!isVisible)}>
                        {isVisible ? <FaEyeSlash /> : <FaEye />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            <FormControlLabel
              {...register("rememberMe")}
              control={<Checkbox />}
              label="Remember Me"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={!isDirty || !isValid || isSubmitting}
              sx={{
                backgroundColor: '#5C4033',  
                py: 1.5,
                borderRadius: '10px',
                textTransform: 'none',
                fontSize: '16px',
                "&:hover": {
                  backgroundColor: '#4a3228'
                }
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={22} sx={{ color: 'white' }} />
              ) : (
                "Log In"
              )}
            </Button>

            <p className='text-center text-gray-500'>
              Don’t have an account?
              <span
                onClick={() => navigate("/register")}
                className='text-amber-900 cursor-pointer ml-1 font-semibold'
              >
                Sign up
              </span>
            </p>

          </form>

        </div>
      </div>

    </div>
  )
}