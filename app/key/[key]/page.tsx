'use client'
import React, { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useParams } from 'next/navigation'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const HomePage = () => {

  const [status, setStatus] = useState('Processing login...')

  const { key } = useParams() as { key: string }

  useEffect(() => {
    const run = async () => {
      try {
        if (!key) {
          setStatus('Error: Missing key parameter')
          return
        }

        console.log("Key:-", key)

        const { data: { session }, error } = await supabase.auth.getSession()
        if (error || !session) {
          setStatus('Error: Could not get session from Supabase')
          return
        }

        console.log("SESSION:-", session);

        const res = await fetch(`https://yourdomain.com/api/tokens/${key}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(session)
        })

        if (!res.ok) {
          setStatus('Error: Could not store tokens')
          return
        }

        setStatus('✅ Login complete! Please return to the app.')
      } catch (err) {
        console.error(err)
        setStatus('Error: Unexpected issue occurred')
      }
    }

    run()
  }, [])

  return (
    <div className="h-screen flex flex-col justify-center items-center text-lg">
      {status}
    </div>
  )
}

export default HomePage
