"use client"

import Image from "next/image"
import { useState } from "react"

export default function Apitester() {

  const [data, setData] = useState("")
  const [result, setResult] = useState<null | { error: string } | { word: string[] } | Record<string, unknown>>(null)
  const [isLoading, setIsLoading] = useState(false)

  const sendData = async () => {
    if (isLoading) return

    setIsLoading(true)
    try {
      const res = await fetch("/api/sorting", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ data })
      })

      const json = await res.json()

      setResult(json)
    } catch (error) {
      setResult({ error: "Request failed" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
      <div style={{ width: "100%", maxWidth: 520, border: "1px solid currentColor", padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <Image src="/logo.png" alt="Logo" width={120} height={120} />
        </div>
        <h1 style={{ marginBottom: 12, textAlign: "center" }}>One Eleven Word Sorter</h1>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 12, flexWrap: "wrap" }}>
          <input
            placeholder="Enter word"
            value={data}
            onChange={(e) => setData(e.target.value)}
            style={{ border: "1px solid currentColor", padding: "6px 10px", minWidth: 240 }}
          />

          <button
            onClick={sendData}
            disabled={isLoading}
            style={{ border: "1px solid currentColor", padding: "6px 12px", opacity: isLoading ? 0.6 : 1, cursor: isLoading ? "not-allowed" : "pointer" }}
          >
            {isLoading ? "Sorting..." : "Sort"}
          </button>
        </div>

        {result !== null && (
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 16 }}>Sorted</h2>
            <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              {"word" in result && Array.isArray(result.word)
                ? JSON.stringify({ word: result.word })
                : JSON.stringify(result)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}