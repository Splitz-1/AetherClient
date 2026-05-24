/*
 * This file is part of LiquidBounce (https://github.com/CCBlueX/LiquidBounce)
 *
 * Copyright (c) 2015 - 2026 CCBlueX
 *
 * LiquidBounce is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * LiquidBounce is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with LiquidBounce. If not, see <https://www.gnu.org/licenses/>.
 */

package net.ccbluex.liquidbounce.integration.interop.protocol.rest.v1.game

import net.ccbluex.liquidbounce.additions.items
import net.ccbluex.liquidbounce.additions.realSelectedSlot
import net.minecraft.client.player.LocalPlayer
import net.minecraft.world.item.ItemStack

/**
 * Player inventory data stub for REST API
 * REST API integration is disabled in this build
 */
data class PlayerInventoryData(
    val items: List<ItemStack> = emptyList(),
    val selectedSlot: Int = 0
) {
    companion object {
        @JvmStatic
        fun fromPlayer(player: LocalPlayer): PlayerInventoryData {
            return PlayerInventoryData(
                items = player.inventory.items.toList(),
                selectedSlot = player.inventory.realSelectedSlot
            )
        }
    }
}
