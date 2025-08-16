// Hook to get profile picture
export function useGetProfileImage (typeAccount) {
  switch (typeAccount) {
    case 'Therapist':
      return (require('../images/therapist.png'))
    case 'Patient':
      return (require('../images/patient.png'))
    case 'Caregiver':
      return (require('../images/caregiver.png'))
  }
}
// Hook to get profile name
export function useGetProfileName (typeAccount) {
  switch (typeAccount) {
    case 'Therapist':
      return ('Terapeuta')
    case 'Patient':
      return ('Paciente')
    case 'Caregiver':
      return ('Cuidador')
  }
}
// Hook to get collection name from database
export function useGetCollectionName (typeAccount) {
  switch (typeAccount) {
    case 'Therapist':
      return ('Therapists')
    case 'Patient':
      return ('Patients')
    case 'Caregiver':
      return ('Caregivers')
  }
}
