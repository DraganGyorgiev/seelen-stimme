import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        tailwindcss(),
	    {
		    name: 'lit-full-reload',
		    enforce: 'post',
		    handleHotUpdate({ server, modules, timestamp }) {
			    const invalidated = new Set<(typeof modules)[number]>()
			    for (const mod of modules) {
				    server.moduleGraph.invalidateModule(mod, invalidated, timestamp, false)
			    }
			    server.ws.send({ type: 'full-reload' })
			    return []
		    },
	    },
    ],
})