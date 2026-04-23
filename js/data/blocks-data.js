/**
 * Block Blast Ultimate - Block Shapes Data
 * ブロック形状の定義（テトロミノ・ペントミノ等）
 */

const BB_BLOCKS = {
    // Shape definitions (2D arrays)
    shapes: {
        // Single
        single: [[1]],
        
        // 2-block
        line2h: [[1, 1]],
        line2v: [[1], [1]],
        
        // 3-block lines
        line3h: [[1, 1, 1]],
        line3v: [[1], [1], [1]],
        
        // 3-block L
        L3a: [[1, 0], [1, 1]],
        L3b: [[1, 1], [1, 0]],
        L3c: [[1, 1], [0, 1]],
        L3d: [[0, 1], [1, 1]],
        
        // 4-block lines
        line4h: [[1, 1, 1, 1]],
        line4v: [[1], [1], [1], [1]],
        
        // 4-block square
        square2: [[1, 1], [1, 1]],
        
        // 4-block L (tetromino L)
        L4a: [[1, 0], [1, 0], [1, 1]],
        L4b: [[1, 1, 1], [1, 0, 0]],
        L4c: [[1, 1], [0, 1], [0, 1]],
        L4d: [[0, 0, 1], [1, 1, 1]],
        
        // 4-block J
        J4a: [[0, 1], [0, 1], [1, 1]],
        J4b: [[1, 0, 0], [1, 1, 1]],
        J4c: [[1, 1], [1, 0], [1, 0]],
        J4d: [[1, 1, 1], [0, 0, 1]],
        
        // 4-block T
        T4a: [[1, 1, 1], [0, 1, 0]],
        T4b: [[0, 1], [1, 1], [0, 1]],
        T4c: [[0, 1, 0], [1, 1, 1]],
        T4d: [[1, 0], [1, 1], [1, 0]],
        
        // 4-block S
        S4a: [[0, 1, 1], [1, 1, 0]],
        S4b: [[1, 0], [1, 1], [0, 1]],
        
        // 4-block Z
        Z4a: [[1, 1, 0], [0, 1, 1]],
        Z4b: [[0, 1], [1, 1], [1, 0]],
        
        // 5-block lines
        line5h: [[1, 1, 1, 1, 1]],
        line5v: [[1], [1], [1], [1], [1]],
        
        // 5-block plus
        plus5: [[0, 1, 0], [1, 1, 1], [0, 1, 0]],
        
        // 5-block L
        L5a: [[1, 0], [1, 0], [1, 0], [1, 1]],
        L5b: [[1, 1, 1, 1], [1, 0, 0, 0]],
        L5c: [[1, 1], [0, 1], [0, 1], [0, 1]],
        L5d: [[0, 0, 0, 1], [1, 1, 1, 1]],
        
        // 3x3 corner
        corner3: [[1, 1, 1], [1, 0, 0], [1, 0, 0]],
        cornerA: [[1, 1, 1], [0, 0, 1], [0, 0, 1]],
        cornerB: [[0, 0, 1], [0, 0, 1], [1, 1, 1]],
        cornerC: [[1, 0, 0], [1, 0, 0], [1, 1, 1]],
        
        // 3x3 square
        square3: [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
        
        // Diagonal
        diag2: [[1, 0], [0, 1]],
        diag3: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
        
        // U shape
        U5: [[1, 0, 1], [1, 1, 1]]
    },
    
    // Shape categories with difficulty weights
    categories: {
        easy: [
            'single', 'line2h', 'line2v', 'line3h', 'line3v',
            'L3a', 'L3b', 'L3c', 'L3d', 'square2'
        ],
        medium: [
            'line4h', 'line4v', 'L4a', 'L4b', 'L4c', 'L4d',
            'J4a', 'J4b', 'J4c', 'J4d', 'T4a', 'T4b', 'T4c', 'T4d',
            'S4a', 'S4b', 'Z4a', 'Z4b'
        ],
        hard: [
            'line5h', 'line5v', 'plus5', 'L5a', 'L5b', 'L5c', 'L5d',
            'corner3', 'cornerA', 'cornerB', 'cornerC', 'U5', 'diag2'
        ],
        extreme: [
            'square3', 'diag3'
        ]
    },
    
    // Drop rates by difficulty tier
    dropRates: {
        beginner: { easy: 70, medium: 30, hard: 0, extreme: 0 },
        easy: { easy: 50, medium: 40, hard: 10, extreme: 0 },
        normal: { easy: 35, medium: 45, hard: 18, extreme: 2 },
        hard: { easy: 20, medium: 45, hard: 30, extreme: 5 },
        expert: { easy: 15, medium: 35, hard: 40, extreme: 10 }
    },
    
    // Get shape by name
    getShape(name) {
        return this.shapes[name];
    },
    
    // Get shape dimensions
    getDimensions(shape) {
        return { rows: shape.length, cols: shape[0].length };
    },
    
    // Count cells
    countCells(shape) {
        let count = 0;
        for (const row of shape) {
            for (const cell of row) {
                if (cell) count++;
            }
        }
        return count;
    },
    
    // Rotate shape 90° CW
    rotate(shape) {
        const rows = shape.length;
        const cols = shape[0].length;
        const result = [];
        for (let c = 0; c < cols; c++) {
            const newRow = [];
            for (let r = rows - 1; r >= 0; r--) {
                newRow.push(shape[r][c]);
            }
            result.push(newRow);
        }
        return result;
    },
    
    // Pick random shape based on difficulty
    pickRandomShape(difficultyTier = 'normal') {
        const rates = this.dropRates[difficultyTier] || this.dropRates.normal;
        const category = BB_Utils.pickWeighted([
            { value: 'easy', weight: rates.easy },
            { value: 'medium', weight: rates.medium },
            { value: 'hard', weight: rates.hard },
            { value: 'extreme', weight: rates.extreme }
        ]);
        const names = this.categories[category] || this.categories.easy;
        return BB_Utils.pick(names);
    },
    
    // Get all shape names
    getAllShapeNames() {
        return Object.keys(this.shapes);
    }
};
