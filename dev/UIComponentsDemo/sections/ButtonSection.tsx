import { useState } from 'react'
import { Button } from '../../../src'
import { DoubleClickIcon, EditIcon, LockIcon, RefreshIcon, SettingsIcon, ViewIcon } from '../../../src/components/icons'

function ExampleHeading({ icon: Icon, children }: { icon: typeof ViewIcon; children: string }) {
    return (
        <h2 className="ui-example-heading">
            <span aria-hidden="true"><Icon size={18} /></span>
            {children}
        </h2>
    )
}

export function ButtonSection() {
    const [loading, setLoading] = useState(false)

    const simulateLoading = () => {
        setLoading(true)
        setTimeout(() => setLoading(false), 2000)
    }

    return (
        <>
            <section className="dev-section">
                <ExampleHeading icon={DoubleClickIcon}>Button Variants</ExampleHeading>
                <div className="dev-row">
                    <Button>Default</Button>
                    <Button variant="primary">Primary</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="warning">Warning</Button>
                    <Button variant="success">Success</Button>
                    <Button variant="ghost">Ghost</Button>
                </div>
            </section>

            <section className="dev-section">
                <ExampleHeading icon={SettingsIcon}>Button Sizes</ExampleHeading>
                <div className="dev-row">
                    <Button size="small">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="large">Large</Button>
                </div>
            </section>

            <section className="dev-section">
                <ExampleHeading icon={ViewIcon}>Transparent Appearance</ExampleHeading>
                <p>
                    Use transparent appearance for controls placed on colored surfaces.
                </p>
                <div className="ui-transparent-sample">
                    <Button appearance="transparent">Default</Button>
                    <Button appearance="transparent" size="small">Small</Button>
                </div>
            </section>

            <section className="dev-section">
                <ExampleHeading icon={LockIcon}>Button States</ExampleHeading>
                <div className="dev-row">
                    <Button disabled>Disabled</Button>
                    <Button variant="primary" disabled>Disabled Primary</Button>
                    <Button block>Block Button (Full Width)</Button>
                </div>
            </section>

            <section className="dev-section">
                <ExampleHeading icon={RefreshIcon}>Loading States</ExampleHeading>
                <p>
                    Click button to see loading state with spinner
                </p>
                <div className="dev-row">
                    <Button variant="primary" loading={loading} onClick={simulateLoading}>
                        Click to Load
                    </Button>
                    <Button loading>Always Loading</Button>
                </div>
            </section>

            <section className="dev-section">
                <ExampleHeading icon={EditIcon}>Text Selectable</ExampleHeading>
                <p>
                    Try selecting text in this button - click won't fire if text is selected
                </p>
                <div className="dev-row">
                    <Button textSelectable onClick={() => alert('Clicked!')}>
                        Select this text
                    </Button>
                </div>
            </section>
        </>
    )
}
