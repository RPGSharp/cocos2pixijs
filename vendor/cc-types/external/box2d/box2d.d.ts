// Type declarations for src/external/box2d/box2d.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace Box2D {}

declare namespace Box2D {
    const postDefs: any[];
    const pointCount: any;
    namespace Collision {
        const IBroadPhase: any;
        namespace b2Collision {
            const s_edgeAO: any;
            const s_edgeBO: any;
            const s_localTangent: any;
            const s_localNormal: any;
            const s_planePoint: any;
            const s_normal: any;
            const s_tangent: any;
            const s_tangent2: any;
            const s_v11: any;
            const s_v12: any;
            const b2CollidePolyTempVec: any;
        }
        namespace b2Distance {
            const s_simplex: any;
            const s_saveA: any;
            const s_saveB: any;
        }
        namespace b2TimeOfImpact {
            const b2_toiCalls: any;
            const b2_toiIters: any;
            const b2_toiMaxIters: any;
            const b2_toiRootIters: any;
            const b2_toiMaxRootIters: any;
            const s_cache: any;
            const s_distanceInput: any;
            const s_xfA: any;
            const s_xfB: any;
            const s_fcn: any;
            const s_distanceOutput: any;
        }
        namespace Shapes {
            namespace b2PolygonShape {
                const s_mat: any;
            }
            namespace b2Shape {
                const e_circleShape: any;
                const e_polygonShape: any;
                const e_edgeShape: any;
                const e_shapeTypeCount: any;
                const e_hitCollide: any;
                const e_missCollide: any;
            }
        }
    }
    namespace Common {
        const b2internal: any;
        namespace b2Settings {
            const VERSION: any;
            const b2_maxManifoldPoints: any;
            const b2_aabbExtension: any;
            const b2_aabbMultiplier: any;
            const b2_linearSlop: any;
            const b2_maxTOIContactsPerIsland: any;
            const b2_maxTOIJointsPerIsland: any;
            const b2_velocityThreshold: any;
            const b2_maxLinearCorrection: any;
            const b2_maxTranslation: any;
            const b2_contactBaumgarte: any;
            const b2_timeToSleep: any;
            const b2_linearSleepTolerance: any;
        }
        namespace Math {
            namespace b2Math {
                const b2Vec2_zero: any;
                const b2Transform_identity: any;
            }
        }
    }
    namespace Dynamics {
        namespace b2Body {
            const s_xf1: any;
            const b2_staticBody: any;
            const b2_kinematicBody: any;
            const b2_dynamicBody: any;
        }
        namespace b2ContactFilter {
            const b2_defaultFilter: any;
        }
        namespace b2ContactListener {
            const b2_defaultListener: any;
        }
        namespace b2ContactManager {
            const s_evalCP: any;
        }
        namespace b2Island {
            const s_impulse: any;
        }
        namespace b2World {
            const s_timestep2: any;
            const s_xf: any;
            const s_backupA: any;
            const s_backupB: any;
            const s_timestep: any;
            const s_queue: any;
            const s_jointColor: any;
        }
        namespace Contacts {
            namespace b2Contact {
                const s_input: any;
            }
            namespace b2ContactSolver {
                const s_worldManifold: any;
                const s_psm: any;
            }
            namespace b2PositionSolverManifold {
                const circlePointA: any;
                const circlePointB: any;
            }
        }
        namespace Joints {
            namespace b2Joint {
                const e_unknownJoint: any;
                const e_revoluteJoint: any;
                const e_prismaticJoint: any;
                const e_distanceJoint: any;
                const e_pulleyJoint: any;
                const e_mouseJoint: any;
                const e_gearJoint: any;
                const e_lineJoint: any;
                const e_weldJoint: any;
                const e_frictionJoint: any;
                const e_inactiveLimit: any;
                const e_atLowerLimit: any;
                const e_atUpperLimit: any;
                const e_equalLimits: any;
            }
            namespace b2PulleyJoint {
                const b2_minPulleyLength: any;
            }
            namespace b2RevoluteJoint {
                const tImpulse: any;
            }
        }
    }
}

declare namespace cc {
    const postDefs: any[];
    const pointCount: any;
    namespace Collision {
        const IBroadPhase: any;
        namespace b2Collision {
            const s_edgeAO: any;
            const s_edgeBO: any;
            const s_localTangent: any;
            const s_localNormal: any;
            const s_planePoint: any;
            const s_normal: any;
            const s_tangent: any;
            const s_tangent2: any;
            const s_v11: any;
            const s_v12: any;
            const b2CollidePolyTempVec: any;
        }
        namespace b2Distance {
            const s_simplex: any;
            const s_saveA: any;
            const s_saveB: any;
        }
        namespace b2TimeOfImpact {
            const b2_toiCalls: any;
            const b2_toiIters: any;
            const b2_toiMaxIters: any;
            const b2_toiRootIters: any;
            const b2_toiMaxRootIters: any;
            const s_cache: any;
            const s_distanceInput: any;
            const s_xfA: any;
            const s_xfB: any;
            const s_fcn: any;
            const s_distanceOutput: any;
        }
        namespace Shapes {
            namespace b2PolygonShape {
                const s_mat: any;
            }
            namespace b2Shape {
                const e_circleShape: any;
                const e_polygonShape: any;
                const e_edgeShape: any;
                const e_shapeTypeCount: any;
                const e_hitCollide: any;
                const e_missCollide: any;
            }
        }
    }
    namespace Common {
        const b2internal: any;
        namespace b2Settings {
            const VERSION: any;
            const b2_maxManifoldPoints: any;
            const b2_aabbExtension: any;
            const b2_aabbMultiplier: any;
            const b2_linearSlop: any;
            const b2_maxTOIContactsPerIsland: any;
            const b2_maxTOIJointsPerIsland: any;
            const b2_velocityThreshold: any;
            const b2_maxLinearCorrection: any;
            const b2_maxTranslation: any;
            const b2_contactBaumgarte: any;
            const b2_timeToSleep: any;
            const b2_linearSleepTolerance: any;
        }
        namespace Math {
            namespace b2Math {
                const b2Vec2_zero: any;
                const b2Transform_identity: any;
            }
        }
    }
    namespace Dynamics {
        namespace b2Body {
            const s_xf1: any;
            const b2_staticBody: any;
            const b2_kinematicBody: any;
            const b2_dynamicBody: any;
        }
        namespace b2ContactFilter {
            const b2_defaultFilter: any;
        }
        namespace b2ContactListener {
            const b2_defaultListener: any;
        }
        namespace b2ContactManager {
            const s_evalCP: any;
        }
        namespace b2Island {
            const s_impulse: any;
        }
        namespace b2World {
            const s_timestep2: any;
            const s_xf: any;
            const s_backupA: any;
            const s_backupB: any;
            const s_timestep: any;
            const s_queue: any;
            const s_jointColor: any;
        }
        namespace Contacts {
            namespace b2Contact {
                const s_input: any;
            }
            namespace b2ContactSolver {
                const s_worldManifold: any;
                const s_psm: any;
            }
            namespace b2PositionSolverManifold {
                const circlePointA: any;
                const circlePointB: any;
            }
        }
        namespace Joints {
            namespace b2Joint {
                const e_unknownJoint: any;
                const e_revoluteJoint: any;
                const e_prismaticJoint: any;
                const e_distanceJoint: any;
                const e_pulleyJoint: any;
                const e_mouseJoint: any;
                const e_gearJoint: any;
                const e_lineJoint: any;
                const e_weldJoint: any;
                const e_frictionJoint: any;
                const e_inactiveLimit: any;
                const e_atLowerLimit: any;
                const e_atUpperLimit: any;
                const e_equalLimits: any;
            }
            namespace b2PulleyJoint {
                const b2_minPulleyLength: any;
            }
            namespace b2RevoluteJoint {
                const tImpulse: any;
            }
        }
    }
}
