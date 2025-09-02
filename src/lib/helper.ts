interface Skin {
    name: string
    rarity: string
    weight: number
    image: string
}

export function getRandomItemsSimple(items: Skin[], count: number): Skin[] {
    const result: Skin[] = []
    let specialFound = false

    // 预计算累积权重数组
    let cumulativeWeights: { item: Skin, cumulative: number }[] = []

    function updateCumulativeWeights() {
        cumulativeWeights = []
        let cumulative = 0

        for (const item of items) {
            // 如果special已经出现过，跳过special物品
            if (specialFound && item.rarity === 'special') {
                continue
            }

            cumulative += item.weight
            cumulativeWeights.push({ item, cumulative })
        }
    }

    updateCumulativeWeights()

    for (let i = 0; i < count; i++) {
        if (cumulativeWeights.length === 0) {
            break
        }

        const totalWeight = cumulativeWeights[cumulativeWeights.length - 1].cumulative
        const random = Math.random() * totalWeight

        // 二分查找找到对应的物品
        let left = 0
        let right = cumulativeWeights.length - 1
        let selectedIndex = -1

        while (left <= right) {
            const mid = Math.floor((left + right) / 2)
            if (random <= cumulativeWeights[mid].cumulative) {
                selectedIndex = mid
                right = mid - 1
            } else {
                left = mid + 1
            }
        }

        if (selectedIndex === -1) {
            selectedIndex = cumulativeWeights.length - 1
        }

        const selectedItem = cumulativeWeights[selectedIndex].item
        result.push({ ...selectedItem })

        // 如果是special物品，更新状态并重新计算累积权重
        if (selectedItem.rarity === 'special' && !specialFound) {
            specialFound = true
            updateCumulativeWeights() // 重新计算累积权重，排除special物品
        }
    }

    return result
}