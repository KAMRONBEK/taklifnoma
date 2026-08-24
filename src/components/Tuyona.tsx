import { useState } from 'react'
import { config } from '../config'
import Section from './Section'

/** To'yona — karta raqami va nusxa olish tugmasi */
export default function Tuyona() {
  const tuyona = config.tuyona
  const [copied, setCopied] = useState(false)

  if (!tuyona) return null

  async function copy() {
    const raw = tuyona!.cardNumber.replace(/\s+/g, '')
    try {
      await navigator.clipboard.writeText(raw)
    } catch {
      // clipboard API ishlamasa (eski brauzer / http) — eski usul
      const input = document.createElement('textarea')
      input.value = raw
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Section className="tuyona" ariaLabel={tuyona.title}>
      <h2 className="tuyona__title">{tuyona.title}</h2>
      <p className="tuyona__description">{tuyona.description}</p>

      <div className="tuyona__card">
        <span className="tuyona__bank">{tuyona.bankName}</span>
        <span className="tuyona__number">{tuyona.cardNumber}</span>
        <span className="tuyona__owner">{tuyona.cardOwner}</span>

        <button type="button" className="button button--ghost" onClick={copy}>
          {copied ? config.labels.tuyonaCopied : config.labels.tuyonaCopy}
        </button>
      </div>

      <p className="tuyona__note">{tuyona.note}</p>
    </Section>
  )
}
