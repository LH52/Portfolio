// A small aircraft seen from above, nose pointing up.
export default function Plane({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16 1.5c1.3 0 2.1 2 2.1 4.6v5.4L30 19.2v2.7l-11.900-3.600v6.200l3.700 2.900v2.100L16 28l-5.800 1.500v-2.100l3.700-2.900v-6.200L2 21.900v-2.700l11.900-7.700V6.100c0-2.600.8-4.600 2.100-4.600Z"
      />
    </svg>
  )
}
