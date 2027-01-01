import { CreateButton } from '@/components/refine-ui/buttons/create'
import { Breadcrumb } from '@/components/refine-ui/layout/breadcrumb'
import { ListView } from '@/components/refine-ui/views/list-view'

const ClassesList = () => {
    return (
        <ListView>
            <Breadcrumb />
            <h1 className="page-title">Classes</h1>
            <div className="intro-row">
                <p>Manage your classes.</p>
                <CreateButton resource="classes" />
            </div>
        </ListView>
    )
}

export default ClassesList