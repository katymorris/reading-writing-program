import { getMaterialsForDay, getMaterialsForWeek } from '../utils/materials';

function renderMultiline(text) {
  return text.split('\n').map((line, i) => (
    <span key={i}>{line}{i < text.split('\n').length - 1 && <br />}</span>
  ));
}

export function DayMaterials({ week, day }) {
  const materials = getMaterialsForDay(week, day);
  if (!materials) return null;

  return (
    <div className="materials-section">
      <div className="materials-header">
        <h3>Materials to Have Ready</h3>
      </div>

      {materials.prepBeforeSession.length > 0 && (
        <div className="materials-group prep-group">
          <h4>Prep Before This Session</h4>
          <div className="prep-cards">
            {materials.prepBeforeSession.map((item, i) => (
              <div key={i} className="prep-card">
                <div className="prep-card-title">{item.task}</div>
                <div className="prep-card-details">{renderMultiline(item.details)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="materials-group">
        <h4>On the Table</h4>
        <div className="materials-chips">
          {materials.sessionMaterials.map((item, i) => (
            <span key={i} className="material-chip">{item}</span>
          ))}
        </div>
      </div>

      {materials.weekSpecific.length > 0 && (
        <div className="materials-group">
          <h4>This Week's Specifics</h4>
          <ul>
            {materials.weekSpecific.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function WeekMaterials({ week }) {
  const materials = getMaterialsForWeek(week);
  if (!materials) return null;

  return (
    <div className="materials-section week-materials">
      <div className="materials-header">
        <h3>Materials for This Week</h3>
      </div>

      <div className="materials-columns">
        <div className="materials-group">
          <h4>Always Have Out</h4>
          <ul>
            {materials.always.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        {materials.thisWeek.length > 0 && (
          <div className="materials-group">
            <h4>Get Ready This Week</h4>
            <div className="prep-cards">
              {materials.thisWeek.map((item, i) => (
                <div key={i} className="prep-card week-prep-card">
                  <div className="prep-card-title">{item.item}</div>
                  <div className="prep-card-details">{item.note}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="materials-group prep-schedule">
        <h4>Prep by Day</h4>
        <div className="prep-days">
          {Object.entries(materials.prepByDay).map(([dayName, tasks]) => (
            tasks.length > 0 && (
              <div key={dayName} className="prep-day">
                <span className="prep-day-label">{dayName.charAt(0).toUpperCase() + dayName.slice(1)}</span>
                <ul>
                  {tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}
