import React, { useState } from 'react'
import { Textarea } from './ui/textarea'
import { Input } from './ui/input'
import { Button } from './ui/button'

const MessageForm = () => {
  const [message, setMessage] = useState<string>("")
  const [delay, setDelay] = useState<string>("")
  const [isSending, setIsSending] = useState<boolean>(false)
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null)
  const [sentMessage, setSentMessage] = useState<string>("")

  const handleToggle = () => {
    if (isSending && timerId) {
      clearTimeout(timerId)
      setIsSending(false)
      setTimerId(null)
      return
    }

    const delayInSeconds = Number(delay)
    if (!message.trim() || isNaN(delayInSeconds)) return

    setIsSending(true)

    const id = setTimeout(() => {
      setSentMessage(message)
      setIsSending(false)
      setMessage("")
      setDelay("")
      setTimerId(null)
    }, delayInSeconds * 1000)

    setTimerId(id)
  }

  return (
    <div className='max-w-md mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-4'>
      <h2 className='text-2xl font-bold text-gray-500'>DM Delay Button</h2>

      <Textarea
        placeholder='Type your message...'
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <Input
        type='number'
        placeholder='Delay in seconds'
        value={delay}
        onChange={(e) => setDelay(e.target.value)}
      />

      <Button
        className={`w-full ${isSending ? 'bg-red-500 hover:bg-red-600 text-white' : ''}`}
        onClick={handleToggle}
      >
        {isSending ? "Cancel Sending" : "Send with Delay"}
      </Button>

      {sentMessage && (
        <p className="text-green-500 text-center font-medium">
          Sent: {sentMessage}
        </p>
      )}
    </div>
  )
}

export default MessageForm
