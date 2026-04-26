import AuthGuard from './components/auth/AuthGuard'
import NdaCreator from './components/NdaCreator'

export default function Page() {
  return (
    <AuthGuard>
      <NdaCreator />
    </AuthGuard>
  )
}
