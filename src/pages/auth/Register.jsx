import React, { useState } from 'react'
import img1 from '../../assets/images/pic.jpg'
import {
  Checkbox,
  TextField,
  FormHelperText,
  InputAdornment,
  IconButton,
  Button,
  CircularProgress
} from '@mui/material'
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import RegisterSchema from '../../validation/RegisterValiedation';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
import useAuth from '../../zustand/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Register() {

  const navigate = useNavigate()
  const regesterHandeler = useAuth(s => s.regesterHandeler)
  const [isVisibale, setIsVisible] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(RegisterSchema),
    mode: 'all'
  });

  const formHandeler = async (data) => {
    await regesterHandeler(data, navigate)
  }

  return (
    <div>
      <div className='grid grid-cols-1 md:grid-cols-2 min-h-screen'>

        <div className='hidden md:block'>
          <img
            src={img1}
            alt=""
            style={{ height: '100%' }}
          />
        </div>

        <div className='back'>
          <div className='bg-zinc-50 size-full'>
            <h1 className='text-center pt-18 text-3xl text-amber-950 font-bold'>Joïe</h1>

            <div className='container mx-auto px-5 md:px-20'>
              <form
                onSubmit={handleSubmit(formHandeler)}
                className='border border-gray-400 rounded-2xl mb-4 shadow-gray-200 p-10 mt-6 flex flex-col gap-4'
              >

                <div className='flex flex-col gap-4'>
                  <p>Name</p>
                  <TextField
                    {...register('name')}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                    fullWidth
                    variant="outlined"
                  />
                </div>

                <div className='flex flex-col gap-4'>
                  <p>Email</p>
                  <TextField
                    {...register('email')}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    fullWidth
                    type='email'
                    variant="outlined"
                  />
                </div>

                <div className='flex flex-col gap-4'>
                  <p>Password</p>
                  <TextField
                    {...register('password')}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                    type={isVisibale ? 'text' : 'password'}
                    fullWidth
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setIsVisible(!isVisibale)}>
                            {isVisibale ? <FaEyeSlash /> : <FaEye />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    variant="outlined"
                  />
                </div>

                <div className='flex flex-col gap-4'>
                  <p>Repeat Password</p>
                  <TextField
                    {...register('repeatPassword')}
                    error={!!errors.repeatPassword}
                    helperText={errors.repeatPassword?.message}
                    type={isVisibale ? 'text' : 'password'}
                    fullWidth
                    variant="outlined"
                  />
                </div>

                <div className='flex flex-col gap-4'>
                  <p>Location</p>
                  <TextField
                    {...register('location')}
                    error={!!errors.location}
                    helperText={errors.location?.message}
                    fullWidth
                    variant="outlined"
                  />
                </div>

                <div className='flex flex-col gap-4'>
                  <p>Phone Number</p>
                  <TextField
                    {...register('phoneNumber')}
                    error={!!errors.phoneNumber}
                    helperText={errors.phoneNumber?.message}
                    type='tel'
                    fullWidth
                    variant="outlined"
                  />
                </div>

                <div>
                  <FormLabel error={!!errors.gender}>Gender</FormLabel>
                  <FormHelperText>
                    {errors.gender?.message}
                  </FormHelperText>

                  <RadioGroup row>
                    <FormControlLabel
                      {...register('gender')}
                      value="female"
                      control={<Radio />}
                      label="Female"
                    />
                    <FormControlLabel
                      {...register('gender')}
                      value="male"
                      control={<Radio />}
                      label="Male"
                    />
                  </RadioGroup>
                </div>

                <div className='flex flex-col'>
                  <FormHelperText>
                    {errors.agree?.message}
                  </FormHelperText>

                  <FormControlLabel
                    {...register('agree')}
                    control={<Checkbox />}
                    label="I Agree Terms and Conditions"
                  />
                </div>

                <div className='flex flex-col gap-4'>
                  <FormControlLabel
                    {...register('rememberMe')}
                    control={<Checkbox />}
                    label="Remember Me"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!isDirty || !isValid || isSubmitting}
                  fullWidth
                  variant="contained"
                  sx={{
                    backgroundColor: '#451a03',
                    py: 1,
                    borderRadius: '8px',
                    textTransform: 'none',
                    "&:hover": {
                      backgroundColor: '#78350f'
                    }
                  }}
                >
                  {isSubmitting ? (
                    <CircularProgress size={22} sx={{ color: 'white' }} />
                  ) : (
                    "Submit"
                  )}
                </Button>

              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}