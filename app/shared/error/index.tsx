import React from 'react'

type Props = {
   msg: string
}

const AppError = (props: Props) => {
  return (
    <div className="text-red-500">Error: {props.msg ?? "Something went wrong!"}</div>
  )
}

export default AppError