export async function getArticles() {
    try {
        const res = await fetch("http://localhost:8001/api/test/getarticle");
        if (!res.ok) {
            throw new Error("Gagal mengambibl data artikel");
        }
        const data = await res.json();
        return data.data;
    }   catch (error) {
        console.error("Error fetching articles:", error);
        return [];
    }
}