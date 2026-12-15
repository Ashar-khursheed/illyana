import { JsonEditor } from '@/components/admin/JsonEditor';
import { homeSchema, workSchema } from '@/components/admin/schema';
import { PageHead } from '@/components/admin/ui';
import { getHome, getWork } from '@/lib/data';
import { saveSettingBlob } from '../../actions';

export const metadata = { title: 'Pages' };

type Props = { searchParams: Promise<{ tab?: string }> };

export default async function PagesAdmin({ searchParams }: Props) {
  const tab = (await searchParams).tab === 'work' ? 'work' : 'home';
  const [home, work] = await Promise.all([getHome(), getWork()]);
  return (
    <>
      <PageHead title="Pages" lede="Edit the home page sections and the portfolio on the Work page.">
        <a href={tab === 'home' ? '/' : '/work'} target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">View page ↗</a>
      </PageHead>
      <nav className="ad-tabs">
        <a href="/admin/pages" className={tab === 'home' ? 'is-on' : ''}>Home page</a>
        <a href="/admin/pages?tab=work" className={tab === 'work' ? 'is-on' : ''}>Work / portfolio</a>
      </nav>
      <form action={saveSettingBlob} className="ad-form" key={tab}>
        <input type="hidden" name="key" value={tab} />
        <input type="hidden" name="return" value={tab === 'home' ? '/admin/pages' : '/admin/pages?tab=work'} />
        {tab === 'home'
          ? <JsonEditor schema={homeSchema} initial={home} />
          : <JsonEditor schema={workSchema} initial={{ items: work }} />}
        <div className="ad-savebar"><button className="ad-btn">Save {tab === 'home' ? 'home page' : 'portfolio'}</button></div>
      </form>
    </>
  );
}
