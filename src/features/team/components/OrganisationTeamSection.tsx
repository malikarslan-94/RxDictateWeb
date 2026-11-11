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
      <div className="flex items-start justify-between gap-6">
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
            <Th>{copy.columns.phone}</Th>
            <Th>{copy.columns.role}</Th>
            <Th />
          </TableHead>
          <tbody>
            {team.rows.map((row) => (
              <Tr key={row.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <Avatar name={row.name} tone="warm" />
                    <p className="font-bold">{row.name}</p>
                  </div>
                </Td>
                <Td>{row.phone}</Td>
                <Td>{row.role}</Td>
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
