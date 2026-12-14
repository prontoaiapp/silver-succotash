import InstitutionalPage from '../../components/InstitutionalPage';
import {regionalMetadata} from '../../lib/seo-regional';
export const metadata=regionalMetadata('profissionais');
export default function Page(){return <InstitutionalPage slug="profissionais"/>}
