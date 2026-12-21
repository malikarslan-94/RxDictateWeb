import { StateMessage } from '@/components';
import {
  Avatar,
  Button,
  Icon,
  Table,
  TableHead,
  Td,
  TextLink,
  Th,
  Tr,
} from '@/ui';

import { teamCopy } from '../copy';
import { useOrganisationTeam } from '../hooks/useOrganisationTeam';
import { OrganisationMemberDialog } from './OrganisationMemberDialog';
import { RemoveMemberDialog } from './RemoveMemberDialog';

const copy = teamCopy.organisation;

/** A company's or RxDictate's own staff, with Add and Remove. */
export function OrganisationTeamSection() {
  const team = useOrganisationTeam();

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <p className="max-w-readable text-body text-ink-secondary">
          {copy.subtitle}
        </p>
        {team.canAdd ? (
          <Button
            label={copy.add}
            icon={<Icon name="plus" className="size-4" />}
            onClick={team.openAdd}
          />
        ) : null}
      </div>
      {team.rows.length > 0 ? (
        <Table>
          <TableHead>
            <Th>{copy.columns.name}</Th>
            {/* A phone shows these under the name instead. */}
            <Th className="hidden sm:table-cell">{copy.columns.phone}</Th>
            <Th className="hidden sm:table-cell">{copy.columns.role}</Th>
            <Th />
          </TableHead>
          <tbody>
            {team.rows.map((row) => (
              <Tr key={row.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <span className="hidden sm:block">
                      <Avatar name={row.name} tone="warm" />
                    </span>
                    <div>
                      <p className="font-bold">{row.name}</p>
                      <p className="text-meta text-ink-secondary sm:hidden">
                        {[row.role, row.phone].join(' · ')}
                      </p>
                    </div>
                  </div>
                </Td>
                <Td className="hidden whitespace-nowrap sm:table-cell">
                  {row.phone}
                </Td>
                <Td className="hidden sm:table-cell">{row.role}</Td>
                <Td className="text-right">
                  {team.canRemove ? (
                    <TextLink
                      label={teamCopy.remove}
                      tone="danger"
                      onClick={() => team.askRemove(row.member)}
                    />
                  ) : null}
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <StateMessage
          isLoading={team.isLoading}
          error={team.error}
          onRetry={team.retry}
          empty={copy.empty}
        />
      )}
      {team.isAdding ? (
        <OrganisationMemberDialog onClose={team.closeAdd} />
      ) : null}
      {team.removing ? (
        <RemoveMemberDialog
          name={team.removing.name}
          isRemoving={team.isRemoving}
          error={team.removeError}
          onRemove={team.remove}
          onClose={team.keep}
        />
      ) : null}
    </section>
  );
}
