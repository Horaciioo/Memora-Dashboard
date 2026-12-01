// Tones of the interface. The two authority ones are reserved to the encadrement roles of
// ROLE_REGISTRY: an administrator is red, a responsable is orange, and nothing else wears
// either. A status or a tag reaching for red or orange takes danger or warning instead
export type Tone =
  | 'brand'
  | 'success'
  | 'caution'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'authorityAdmin'
  | 'authorityLead'
