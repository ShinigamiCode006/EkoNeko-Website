EKONEKO DEMO SEED DATA - ALL SIMULATED, NOT MEASURED.
Label as "Demo data, simulated" in any demo or pitch.

readings.csv / readings.json   190 readings, 6 sites, 22 Oct - 20 Nov 2026
frames/                        one synthetic speckle-like PNG (128x128, grayscale) per reading
sites.json                     site metadata (coordinates approximate placeholders)
rainfall.csv                   daily rainfall per site (simulated)

status: detected | not_detected | inconclusive
  inconclusive rows have null count/size fields (confidence < 0.60, caused by poor capture)

Planted events (so trend/alert features have something to find):
  A. S-05 Pushkar Lake: ~3x rise from 18 Nov, after the 16 Nov rainfall
  B. S-04 Man Sagar Lake: short spike 5-6 Nov
  C. S-02 Jaipur Water Works Inlet: bad captures on 17 Nov (blur + low laser power) -> inconclusive
  D. S-03 Ana Sagar Lake: mild rise from 17 Nov
Regenerate with: python generate_seed.py (seed 42)
