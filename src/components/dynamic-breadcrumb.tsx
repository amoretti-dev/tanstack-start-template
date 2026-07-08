import { isMatch, Link, useMatches } from '@tanstack/react-router'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './ui/breadcrumb'

export const Breadcrumbs = () => {
    const matches = useMatches()

    if (matches.some((match) => match.status === 'pending')) return null

    const matchesWithCrumbs = matches.filter((match) =>
        isMatch(match, 'loaderData.crumb'),
    )

    return (
        <Breadcrumb>
            <BreadcrumbList>
                {matchesWithCrumbs.map((match, i) => {
                    const isLast = i === matchesWithCrumbs.length - 1
                    const loaderData = match.loaderData as
                        | { crumb: string; crumbPath?: string }
                        | undefined

                    const to = loaderData?.crumbPath ?? match.fullPath

                    return (
                        <BreadcrumbItem key={match.id}>
                            {isLast ? (
                                <BreadcrumbPage>{loaderData?.crumb}</BreadcrumbPage>
                            ) : (
                                <BreadcrumbLink asChild>
                                    <Link to={to} params={match.params}>
                                        {loaderData?.crumb}
                                    </Link>
                                </BreadcrumbLink>
                            )}
                            {!isLast && <BreadcrumbSeparator />}
                        </BreadcrumbItem>
                    )
                })}
            </BreadcrumbList>
        </Breadcrumb>
    )
}