import { quizConfig } from '../config'
import { asset } from '../utils/asset'

export function ClinicHeader() {
  return (
    <header className="clinic-header">
      <div className="clinic-header-inner">
        <a
          className="clinic-brand"
          href={quizConfig.clinicUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={quizConfig.clinicName}
        >
          <img
            src={asset('logo-icon.png')}
            alt=""
            className="clinic-logo-icon"
            width={44}
            height={40}
          />
          <span className="clinic-brand-text">{quizConfig.clinicShortName}</span>
        </a>
        <span className="clinic-workshop-tag">{quizConfig.workshopLabel}</span>
      </div>
    </header>
  )
}