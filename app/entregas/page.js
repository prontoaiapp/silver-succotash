import ModulePage from '../../components/ModulePage';
import {regionalMetadata} from '../../lib/seo-regional';
export const metadata=regionalMetadata('entregas');
export default function Page(){return <ModulePage slug="entregas"/>}
