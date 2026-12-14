import ModulePage from '../../components/ModulePage';
import {regionalMetadata} from '../../lib/seo-regional';
export const metadata=regionalMetadata('empresas');
export default function Page(){return <ModulePage slug="empresas"/>}
