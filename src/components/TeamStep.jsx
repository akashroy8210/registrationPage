import FloatingField from './FloatingField';
import './TeamStep.css';

const REFERRAL_OPTIONS = [
  { value: 'Cityrep', label: 'Through City Representatives' },
  { value: 'School', label: 'Through Your School/Teacher' },
  { value: 'Friends', label: 'Through Friends or Family' },
  { value: 'Social Media', label: 'Through Social Media Platforms' },
  { value: 'Newspaper', label: 'Through Newspaper or Magazine' },
  { value: 'Website', label: 'Through the Official Technothlon Website' },
  { value: 'Already Participated', label: 'I Have Already Participated Before' },
  { value: 'Event', label: 'Through a Local Event/Workshop' },
  { value: 'Other', label: 'Other' },
];

export default function TeamStep({
  team,
  onChange,
  countries,
  states,
  cities,
}) {
  return (
    <div className="step-content">
      <div className="form-section">
        <h3 className="form-section-heading">TEAM DETAILS</h3>
        <div className="form-grid-2">
          <FloatingField label="Squad" htmlFor="squad" readOnly>
            <input
              type="text"
              id="squad"
              name="squad"
              readOnly
              value={team.squad ? `${team.squad} Squad` : ''}
              placeholder="Auto-selected from Class"
            />
          </FloatingField>

          <FloatingField label="Examination language" htmlFor="language">
            <select
              id="language"
              name="language"
              required
              value={team.language}
              onChange={onChange}
            >
              <option value="" disabled>
                Select Language
              </option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </FloatingField>
        </div>
      </div>

      <div className="form-section">
        <div className="form-grid-2">
          <FloatingField label="Country" htmlFor="country">
            <input
              type="text"
              id="country"
              name="country"
              list="countries-list"
              placeholder="Select Country"
              required
              value={team.country}
              onChange={onChange}
            />
            <datalist id="countries-list">
              {countries.map((country) => (
                <option key={country} value={country} />
              ))}
            </datalist>
          </FloatingField>

          <FloatingField label="State" htmlFor="state">
            <input
              type="text"
              id="state"
              name="state"
              list="states-list"
              placeholder="Select State"
              required
              value={team.state}
              onChange={onChange}
            />
            <datalist id="states-list">
              {states.map((stateName) => (
                <option key={stateName} value={stateName} />
              ))}
            </datalist>
          </FloatingField>
        </div>

        <div className="city-filter-row">
          <FloatingField label="city" htmlFor="city">
            <input
              type="text"
              id="city"
              name="city"
              list="cities-list"
              autoComplete="off"
              placeholder="City"
              required
              value={team.city}
              onChange={onChange}
            />
            <datalist id="cities-list">
              {cities.map((cityName) => (
                <option key={cityName} value={cityName} />
              ))}
            </datalist>
          </FloatingField>
          <p className="field-hint">Search to filter cities.</p>
        </div>
      </div>

      <div className="form-section">
        <h3 className="form-subsection-label">How did you hear about Technothlon?</h3>
        <div className="form-grid-2">
          <FloatingField label="Select an option" htmlFor="view">
            <select
              id="view"
              name="view"
              required
              value={team.view}
              onChange={onChange}
            >
              <option value="" disabled>
                Select
              </option>
              {REFERRAL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </FloatingField>
        </div>
      </div>
    </div>
  );
}

