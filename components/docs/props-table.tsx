import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Prop {
  name: string
  type: string
  defaultValue: string
  description: string
}

interface PropsTableProps {
  props: Prop[]
}

export function PropsTable({ props }: PropsTableProps) {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="h-12 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Prop
            </TableHead>
            <TableHead className="h-12 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Type
            </TableHead>
            <TableHead className="h-12 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Default
            </TableHead>
            <TableHead className="h-12 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Description
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {props.map((prop) => (
            <TableRow key={prop.name} className="border-border">
              <TableCell className="px-6 py-4">
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-medium text-foreground">
                  {prop.name}
                </code>
              </TableCell>
              <TableCell className="px-6 py-4">
                <code className="font-mono text-xs text-muted-foreground">
                  {prop.type}
                </code>
              </TableCell>
              <TableCell className="px-6 py-4">
                <code className="font-mono text-xs text-muted-foreground">
                  {prop.defaultValue}
                </code>
              </TableCell>
              <TableCell className="px-6 py-4 text-sm text-muted-foreground">
                {prop.description}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
