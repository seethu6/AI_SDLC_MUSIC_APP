import React, { useEffect, useState } from 'react'

type Props = {
  onSearch: (q: string) => void
}

const SearchBar: React.FC<Props> = ({ onSearch }) => {
  const [value, setValue] = useState('')

  useEffect(() => {
    const t = setTimeout(() => onSearch(value), 250)
    return () => clearTimeout(t)
  }, [value, onSearch])

  return (
    <input aria-label="Search" placeholder="Search songs or artists" value={value} onChange={e => setValue(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #e5e7eb' }} />
  )
}

export default SearchBar
